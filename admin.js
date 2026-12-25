const adminState = {
  loading: true,
  owner: null,
  filter: 'all',
  bookings: [],
  error: '',
};

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 3400);
}

function escapeHtml(val) {
  return String(val ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatINR(n) {
  return '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN');
}

async function checkSession() {
  adminState.loading = true;
  renderAdmin();
  try {
    const res = await fetch('/api/auth/me', { credentials: 'include' });
    if (res.ok) {
      const data = await res.json();
      adminState.owner = data.owner;
      await loadBookings();
    } else {
      adminState.owner = null;
      adminState.bookings = [];
    }
  } catch {
    adminState.owner = null;
    adminState.error = 'Backend server is not reachable. Please run the Node.js server.';
  } finally {
    adminState.loading = false;
    renderAdmin();
  }
}

async function loadBookings() {
  const q = adminState.filter !== 'all' ? `?status=${encodeURIComponent(adminState.filter)}` : '';
  const res = await fetch(`/api/admin/bookings${q}`, { credentials: 'include' });
  if (res.status === 401) {
    adminState.owner = null;
    adminState.bookings = [];
    renderAdmin();
    return;
  }
  const data = await res.json();
  adminState.bookings = data.bookings || [];
}

async function updateStatus(id, status) {
  try {
    const res = await fetch(`/api/admin/bookings/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to update status.');
    }
    showToast(`Booking ${data.booking.ref_code} marked as ${status}.`);
    await loadBookings();
    renderAdmin();
  } catch (err) {
    showToast(err.message || 'Action failed.');
  }
}

function renderAdmin() {
  const root = document.getElementById('admin-root');
  if (!root) return;

  if (adminState.loading) {
    root.innerHTML = `<div class="surface-card login-card" style="text-align:center;">Checking owner session...</div>`;
    return;
  }

  if (!adminState.owner) {
    root.innerHTML = `
      <div class="surface-card login-card">
        <span class="kicker">AUTHORIZED ACCESS ONLY</span>
        <h1 class="card-title" style="font-size:1.7rem;margin-bottom:6px;">Owner Sign In</h1>
        <p style="margin:0 0 18px;color:var(--text-body);font-size:0.9rem;">
          Sign in with your business owner credentials to view and approve pilgrimage bookings.
        </p>
        ${adminState.error ? `<div class="notice-box" style="margin-bottom:14px;border-color:var(--danger);color:var(--danger);">${escapeHtml(adminState.error)}</div>` : ''}
        <form id="owner-login-form" class="form-grid" style="grid-template-columns:1fr;">
          <div class="field">
            <label for="owner-email">Owner Email</label>
            <input id="owner-email" type="email" autocomplete="username" required placeholder="purushottampandey74@gmail.com" />
          </div>
          <div class="field">
            <label for="owner-password">Password</label>
            <input id="owner-password" type="password" autocomplete="current-password" required placeholder="Enter owner password" />
          </div>
          <button type="submit" class="btn btn-primary btn-full" style="margin-top:6px;">Sign In</button>
        </form>
      </div>
    `;

    document.getElementById('owner-login-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      adminState.error = '';
      const email = document.getElementById('owner-email').value.trim();
      const password = document.getElementById('owner-password').value;

      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          adminState.error = data.error || 'Invalid credentials.';
          renderAdmin();
          return;
        }
        adminState.owner = data.owner;
        await loadBookings();
        renderAdmin();
        showToast('Signed in as Owner.');
      } catch {
        adminState.error = 'Unable to reach authentication server.';
        renderAdmin();
      }
    });
    return;
  }

  root.innerHTML = `
    <div class="admin-topbar">
      <div>
        <span class="kicker">AUTHENTICATED OWNER DASHBOARD</span>
        <h1 class="section-title" style="font-size:2rem;">Booking Requests</h1>
        <p style="margin:4px 0 0;color:var(--text-muted);font-size:0.88rem;">Signed in as <strong>${escapeHtml(adminState.owner.email)}</strong></p>
      </div>
      <button type="button" class="btn btn-outline btn-sm" id="logout-btn">Sign Out</button>
    </div>

    <div class="pill-bar">
      ${['all', 'pending', 'approved', 'rejected']
        .map(
          (f) => `<button type="button" class="filter-pill ${adminState.filter === f ? 'active' : ''}" data-filter="${f}">${f.charAt(0).toUpperCase() + f.slice(1)}</button>`
        )
        .join('')}
    </div>

    ${
      adminState.bookings.length === 0
        ? `<div class="surface-card" style="text-align:center;color:var(--text-muted);">No ${adminState.filter === 'all' ? '' : adminState.filter + ' '}booking requests found.</div>`
        : `<div class="booking-list">
            ${adminState.bookings
              .map(
                (b) => `
                  <article class="booking-row">
                    <div style="flex:1;min-width:260px;">
                      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
                        <strong>${escapeHtml(b.ref_code)}</strong>
                        <span class="status-pill status-${escapeHtml(b.status)}">${escapeHtml(b.status)}</span>
                      </div>
                      <div style="font-weight:600;">${escapeHtml(b.full_name)} • ${escapeHtml(b.travelers)} pax</div>
                      <div style="font-size:0.86rem;color:var(--text-body);">
                        ${escapeHtml(b.circuit_name)} (${escapeHtml(b.tier_name)}) • ${escapeHtml(b.arrival_date)} → ${escapeHtml(b.departure_date)}
                      </div>
                      <div style="font-size:0.82rem;color:var(--text-muted);margin-top:4px;">
                        ${escapeHtml(b.email)} • ${escapeHtml(b.phone)} • Total: <strong>${formatINR(b.total_amount)}</strong> (10% Deposit: ${formatINR(b.deposit_amount)})
                      </div>
                    </div>
                    <div class="admin-actions">
                      ${
                        b.status !== 'approved'
                          ? `<button type="button" class="btn btn-primary btn-sm" data-approve="${b.id}">Approve</button>`
                          : ''
                      }
                      ${
                        b.status !== 'rejected'
                          ? `<button type="button" class="btn btn-outline btn-sm" data-reject="${b.id}">Reject</button>`
                          : ''
                      }
                    </div>
                  </article>
                `
              )
              .join('')}
          </div>`
    }
  `;

  document.getElementById('logout-btn')?.addEventListener('click', async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    adminState.owner = null;
    adminState.bookings = [];
    renderAdmin();
    showToast('Signed out.');
  });

  document.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      adminState.filter = btn.dataset.filter;
      await loadBookings();
      renderAdmin();
    });
  });

  document.querySelectorAll('[data-approve]').forEach((btn) => {
    btn.addEventListener('click', () => updateStatus(btn.dataset.approve, 'approved'));
  });

  document.querySelectorAll('[data-reject]').forEach((btn) => {
    btn.addEventListener('click', () => updateStatus(btn.dataset.reject, 'rejected'));
  });
}

document.addEventListener('DOMContentLoaded', checkSession);
