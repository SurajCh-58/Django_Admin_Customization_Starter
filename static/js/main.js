(function () {
  "use strict";

  // ─── Theme ────────────────────────────────────────────────────────────────
  const Theme = {
    key: "adminpanel-theme",
    init() {
      const saved = localStorage.getItem(this.key) || "light";
      this.apply(saved);
    },
    apply(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem(this.key, theme);
      const btn = document.getElementById("theme-toggle");
      if (btn) {
        btn.querySelector(".icon-sun")?.classList.toggle("hidden", theme === "dark");
        btn.querySelector(".icon-moon")?.classList.toggle("hidden", theme === "light");
      }
    },
    toggle() {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      this.apply(current === "light" ? "dark" : "light");
    },
  };

  // ─── Sidebar ──────────────────────────────────────────────────────────────
  const Sidebar = {
    el: null,
    overlay: null,
    isOpen: false,
    init() {
      this.el = document.getElementById("sidebar");
      this.overlay = document.getElementById("sidebar-overlay");
      if (!this.el) return;

      // Restore collapsed state on desktop
      const collapsed = localStorage.getItem("sidebar-collapsed") === "true";
      if (collapsed && window.innerWidth >= 1024) this.collapse();

      // Mobile: start closed
      if (window.innerWidth < 1024) this.close();

      // Submenu: restore open state
      document.querySelectorAll("[data-submenu]").forEach((trigger) => {
        const id = trigger.dataset.submenu;
        const sub = document.getElementById(id);
        if (!sub) return;
        const isActive = sub.querySelector(".active");
        if (isActive) this.openSubmenu(trigger, sub);
        trigger.addEventListener("click", (e) => {
          e.preventDefault();
          this.toggleSubmenu(trigger, sub);
        });
      });
    },
    open() {
      this.isOpen = true;
      this.el.classList.remove("-translate-x-full");
      this.overlay?.classList.remove("hidden");
      document.body.classList.add("overflow-hidden", "lg:overflow-auto");
    },
    close() {
      this.isOpen = false;
      this.el.classList.add("-translate-x-full");
      this.overlay?.classList.add("hidden");
      document.body.classList.remove("overflow-hidden");
    },
    toggle() {
      if (window.innerWidth < 1024) {
        this.isOpen ? this.close() : this.open();
      } else {
        const collapsed = this.el.classList.contains("sidebar-collapsed");
        collapsed ? this.expand() : this.collapse();
      }
    },
    collapse() {
      this.el.classList.add("sidebar-collapsed");
      localStorage.setItem("sidebar-collapsed", "true");
      document.getElementById("main-content")?.classList.add("sidebar-collapsed-content");
    },
    expand() {
      this.el.classList.remove("sidebar-collapsed");
      localStorage.setItem("sidebar-collapsed", "false");
      document.getElementById("main-content")?.classList.remove("sidebar-collapsed-content");
    },
    toggleSubmenu(trigger, sub) {
      const isOpen = !sub.classList.contains("hidden");
      if (isOpen) {
        this.closeSubmenu(trigger, sub);
      } else {
        this.openSubmenu(trigger, sub);
      }
    },
    openSubmenu(trigger, sub) {
      sub.classList.remove("hidden");
      trigger.querySelector(".submenu-arrow")?.classList.add("rotate-180");
    },
    closeSubmenu(trigger, sub) {
      sub.classList.add("hidden");
      trigger.querySelector(".submenu-arrow")?.classList.remove("rotate-180");
    },
  };

  // ─── Search ───────────────────────────────────────────────────────────────
  const Search = {
    modal: null,
    input: null,
    init() {
      this.modal = document.getElementById("search-modal");
      this.input = document.getElementById("search-input");

      // Keyboard shortcut
      document.addEventListener("keydown", (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === "k") {
          e.preventDefault();
          this.open();
        }
        if (e.key === "Escape") this.close();
      });

      // Filter table rows on change page search
      const tableSearch = document.getElementById("table-search");
      if (tableSearch) {
        tableSearch.addEventListener("input", this.filterTable.bind(this));
      }
    },
    open() {
      if (!this.modal) return;
      this.modal.classList.remove("hidden");
      this.input?.focus();
    },
    close() {
      this.modal?.classList.add("hidden");
    },
    filterTable(e) {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll("#result-list tr").forEach((row) => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(q) ? "" : "none";
      });
    },
  };

  // ─── Notifications ────────────────────────────────────────────────────────
  const Notifications = {
    panel: null,
    init() {
      this.panel = document.getElementById("notifications-panel");
    },
    toggle() {
      this.panel?.classList.toggle("hidden");
      // Close user menu if open
      document.getElementById("user-menu")?.classList.add("hidden");
    },
  };

  // ─── User Menu ────────────────────────────────────────────────────────────
  const UserMenu = {
    menu: null,
    init() {
      this.menu = document.getElementById("user-menu");
    },
    toggle() {
      this.menu?.classList.toggle("hidden");
      // Close notifications if open
      document.getElementById("notifications-panel")?.classList.add("hidden");
    },
  };

  // ─── Toast ────────────────────────────────────────────────────────────────
  const Toast = {
    show(message, type = "success") {
      const colors = {
        success: "bg-emerald-500",
        error: "bg-red-500",
        warning: "bg-amber-500",
        info: "bg-blue-500",
      };
      const icons = {
        success: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`,
        error: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
        warning: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>`,
        info: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
      };

      const toast = document.createElement("div");
      toast.className = `fixed bottom-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-xl text-white text-sm font-medium shadow-lg transform translate-y-16 opacity-0 transition-all duration-300 ${colors[type] || colors.info}`;
      toast.innerHTML = `<span>${icons[type] || icons.info}</span><span>${message}</span>`;
      document.body.appendChild(toast);

      requestAnimationFrame(() => {
        toast.classList.remove("translate-y-16", "opacity-0");
      });

      setTimeout(() => {
        toast.classList.add("translate-y-16", "opacity-0");
        setTimeout(() => toast.remove(), 300);
      }, 3500);
    },
  };

  // ─── Delete Confirmation ──────────────────────────────────────────────────
  const DeleteConfirm = {
    modal: null,
    targetForm: null,
    init() {
      this.modal = document.getElementById("delete-confirm-modal");
    },
    show(formId) {
      this.targetForm = document.getElementById(formId);
      this.modal?.classList.remove("hidden");
    },
    confirm() {
      this.targetForm?.submit();
      this.modal?.classList.add("hidden");
    },
    cancel() {
      this.modal?.classList.add("hidden");
      this.targetForm = null;
    },
  };

  // ─── Select All ───────────────────────────────────────────────────────────
  function initSelectAll() {
    const selectAll = document.getElementById("action-toggle");
    if (!selectAll) return;
    selectAll.addEventListener("change", function () {
      document.querySelectorAll(".action-select").forEach((cb) => {
        cb.checked = this.checked;
      });
    });
  }

  // ─── Filters Sidebar ──────────────────────────────────────────────────────
  const FilterPanel = {
    panel: null,
    init() {
      this.panel = document.getElementById("filter-panel");
    },
    toggle() {
      this.panel?.classList.toggle("hidden");
    },
  };

  // ─── Close on Outside Click ───────────────────────────────────────────────
  function initOutsideClicks() {
    document.addEventListener("click", (e) => {
      // User menu
      const userBtn = document.getElementById("user-menu-btn");
      const userMenu = document.getElementById("user-menu");
      if (userMenu && !userMenu.classList.contains("hidden")) {
        if (!userMenu.contains(e.target) && !userBtn?.contains(e.target)) {
          userMenu.classList.add("hidden");
        }
      }
      // Notifications
      const notifBtn = document.getElementById("notifications-btn");
      const notifPanel = document.getElementById("notifications-panel");
      if (notifPanel && !notifPanel.classList.contains("hidden")) {
        if (!notifPanel.contains(e.target) && !notifBtn?.contains(e.target)) {
          notifPanel.classList.add("hidden");
        }
      }
      // Overlay click closes mobile sidebar
      if (e.target === document.getElementById("sidebar-overlay")) {
        Sidebar.close();
      }
      // Search modal
      if (e.target === document.getElementById("search-modal")) {
        Search.close();
      }
    });
  }

  // ─── Django Messages Auto-dismiss ─────────────────────────────────────────
  function initDjangoMessages() {
    document.querySelectorAll(".django-message").forEach((msg) => {
      setTimeout(() => {
        msg.style.transition = "opacity 0.4s";
        msg.style.opacity = "0";
        setTimeout(() => msg.remove(), 400);
      }, 4000);
      msg.querySelector(".close-msg")?.addEventListener("click", () => {
        msg.style.opacity = "0";
        setTimeout(() => msg.remove(), 400);
      });
    });
  }

  // ─── Init ─────────────────────────────────────────────────────────────────
  document.addEventListener("DOMContentLoaded", () => {
    Theme.init();
    Sidebar.init();
    Search.init();
    Notifications.init();
    UserMenu.init();
    DeleteConfirm.init();
    FilterPanel.init();
    initSelectAll();
    initOutsideClicks();
    initDjangoMessages();
  });

  // ─── Global Exports ───────────────────────────────────────────────────────
  window.AdminPanel = {
    Theme,
    Sidebar,
    Search,
    Notifications,
    UserMenu,
    Toast,
    DeleteConfirm,
    FilterPanel,
  };
})();