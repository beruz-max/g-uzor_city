/**
 * GUZOR CITY — Authentication
 */
const GCAuth = {
  isLoggedIn() {
    return !!GCStorage.getUser();
  },
  getUser() {
    return GCStorage.getUser();
  },
  getRole() {
    const u = this.getUser();
    return u ? u.role : 'guest';
  },
  hasRole(...roles) {
    return roles.includes(this.getRole());
  },
  can(permission) {
    const role = this.getRole();
    const matrix = {
      guest: [],
      user: ['review', 'favorite', 'announce', 'report'],
      business_owner: ['review', 'favorite', 'announce', 'report', 'manage_business'],
      moderator: ['review', 'favorite', 'announce', 'report', 'moderate'],
      admin: ['*'],
      super_admin: ['*']
    };
    const perms = matrix[role] || [];
    return perms.includes('*') || perms.includes(permission);
  },
  login(emailOrUser, password) {
    const login = String(emailOrUser || '').trim().toLowerCase();
    const pass = String(password || '');

    // Primary admin: norsafarov / behruzcr7
    if ((login === 'norsafarov' || login === 'norsafarov@guzor.local') && pass === 'behruzcr7') {
      const user = {
        id: 'admin-norsafarov',
        email: 'norsafarov@guzor.local',
        username: 'norsafarov',
        name: 'Norsafarov',
        role: 'admin',
        avatar: null,
        createdAt: new Date().toISOString(),
        isDemo: true
      };
      GCStorage.setUser(user);
      return { success: true, user };
    }

    const demos = [
      { email: 'user@guzor.demo', password: 'demo123', role: 'user', name: 'Demo User' },
      { email: 'business@guzor.demo', password: 'demo123', role: 'business_owner', name: 'Demo Business Owner' },
      { email: 'admin@guzor.demo', password: 'admin123', role: 'admin', name: 'Demo Admin' },
      { email: 'mod@guzor.demo', password: 'mod123', role: 'moderator', name: 'Demo Moderator' }
    ];
    const found = demos.find((a) => a.email.toLowerCase() === login && a.password === pass);
    if (!found) {
      return { success: false, error: "Login yoki parol noto'g'ri" };
    }
    const user = {
      id: GCHelpers.uid(),
      email: found.email,
      name: found.name,
      role: found.role,
      avatar: null,
      createdAt: new Date().toISOString(),
      isDemo: true
    };
    GCStorage.setUser(user);
    return { success: true, user };
  },
  register({ name, email, password, role = 'user' }) {
    if (!name || !email || !password) {
      return { success: false, error: "Barcha maydonlar to'ldirilishi shart" };
    }
    if (password.length < 6) {
      return { success: false, error: "Parol kamida 6 belgidan iborat bo'lsin" };
    }
    const user = {
      id: GCHelpers.uid(),
      email,
      name,
      role: role === 'business_owner' ? 'business_owner' : 'user',
      avatar: null,
      createdAt: new Date().toISOString(),
      isDemo: true
    };
    GCStorage.setUser(user);
    return { success: true, user };
  },
  logout() {
    GCStorage.clearUser();
    const path = window.location.pathname;
    if (path.includes('/admin')) {
      window.location.href = 'login.html';
    } else {
      window.location.href = GCHelpers.basePath() + 'index.html';
    }
  },
  requireAuth(redirect = true) {
    if (!this.isLoggedIn()) {
      if (redirect) {
        const base = GCHelpers.basePath();
        window.location.href = base + 'auth/login.html?redirect=' + encodeURIComponent(window.location.href);
      }
      return false;
    }
    return true;
  },
  requireAdmin() {
    if (!this.isLoggedIn() || !this.hasRole('admin', 'super_admin')) {
      window.location.href = 'login.html';
      return false;
    }
    return true;
  },
  requireRole(...roles) {
    if (!this.hasRole(...roles) && !this.hasRole('admin', 'super_admin')) {
      GCHelpers.toast("Ruxsat yo'q", 'error');
      return false;
    }
    return true;
  }
};
