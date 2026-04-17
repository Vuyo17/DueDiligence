/**
 * MzansiIQ — Auth Module
 * Handles login/logout state via localStorage and controls nav visibility.
 */
const MiqAuth = (() => {
  const SESSION_KEY = 'miq_session';

  function isLoggedIn() {
    return !!localStorage.getItem(SESSION_KEY);
  }

  function login(email) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ email, ts: Date.now() }));
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
  }

  function getUser() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch {
      return null;
    }
  }

  /**
   * Call on every page load.
   * @param {Object} options
   * @param {boolean} [options.requireAuth=false]  Redirect guests to login.
   * @param {string}  [options.loginPath]          Relative path to login.html.
   * @param {string}  [options.homePath]           Relative path to index.html (for logout redirect).
   */
  function initNav(options) {
    options = options || {};
    const loggedIn = isLoggedIn();
    const user = getUser();

    // Show/hide elements that require authentication
    document.querySelectorAll('[data-auth]').forEach(function (el) {
      el.style.display = loggedIn ? '' : 'none';
    });

    // Update the Sign In / Sign Out button
    const authBtn = document.getElementById('nav-auth-btn');
    if (authBtn) {
      if (loggedIn) {
        authBtn.textContent = 'Sign Out';
        authBtn.removeAttribute('href');
        authBtn.style.cursor = 'pointer';
        authBtn.onclick = function (e) {
          e.preventDefault();
          logout();
          window.location.href = options.homePath || '../index.html';
        };
      }
      // If not logged in, button already points to login.html — no change needed.
    }

    // Show user email in nav if element exists
    const userLabel = document.getElementById('nav-user-label');
    if (userLabel) {
      if (loggedIn && user) {
        userLabel.textContent = user.email;
        userLabel.style.display = '';
      } else {
        userLabel.style.display = 'none';
      }
    }

    // Guard: redirect unauthenticated users away from protected pages
    if (options.requireAuth && !loggedIn) {
      window.location.replace(options.loginPath || '../login/login.html');
    }
  }

  return { isLoggedIn, login, logout, getUser, initNav };
})();
