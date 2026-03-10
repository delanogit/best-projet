// ══════════════════════════════════════
//  IJEKI-AI SARL App — main.js
// ══════════════════════════════════════

const Store = {
    get(key)      { try { return JSON.parse(localStorage.getItem('ijeki_' + key)); } catch { return null; } },
    set(key, val) { localStorage.setItem('ijeki_' + key, JSON.stringify(val)); },
    remove(key)   { localStorage.removeItem('ijeki_' + key); }
  };
  
  function initData() {
    if (!Store.get('initialized')) {
      Store.set('users', [
        { id:1, username:'admin',       password:'admin123', role:'admin',       name:'Administrateur' },
        { id:2, username:'responsable', password:'resp123',  role:'responsable', name:'Marie Dupont'   },
        { id:3, username:'superviseur', password:'sup123',   role:'superviseur', name:'Jean Martin'    }
      ]);
      Store.set('techniciens', [
        { id:1, nom:'Karim Benali',  email:'k.benali@tech.com', telephone:'06 12 34 56 78', specialite:'Électricité',  statut:'disponible', avatar:'KB' },
        { id:2, nom:'Sophie Leroy',  email:'s.leroy@tech.com',  telephone:'06 23 45 67 89', specialite:'Plomberie',    statut:'en mission', avatar:'SL' },
        { id:3, nom:'Ahmed Tazi',    email:'a.tazi@tech.com',   telephone:'06 34 56 78 90', specialite:'Climatisation',statut:'disponible', avatar:'AT' },
        { id:4, nom:'Laura Martin',  email:'l.martin@tech.com', telephone:'06 45 67 89 01', specialite:'Informatique', statut:'congé',      avatar:'LM' }
      ]);
      Store.set('clients', [
        { id:1, nom:'Entreprise ABC', email:'contact@abc.com', telephone:'01 23 45 67 89', adresse:'15 Rue de la Paix, Paris',    type:'entreprise' },
        { id:2, nom:'Jean Dupont',    email:'jdupont@mail.com',telephone:'06 11 22 33 44', adresse:'8 Avenue Foch, Lyon',         type:'particulier' },
        { id:3, nom:'Société XYZ',   email:'info@xyz.fr',     telephone:'01 99 88 77 66', adresse:'25 Bd Haussmann, Paris',      type:'entreprise' },
        { id:4, nom:'Fatima Ouali',  email:'f.ouali@mail.com',telephone:'06 55 44 33 22', adresse:'3 Rue du Port, Marseille',    type:'particulier' }
      ]);
      Store.set('interventions', [
        { id:1, titre:'Réparation électrique urgente',    clientId:1, technicienId:1, statut:'en cours',  priorite:'haute',  date:'2025-01-15', description:'Coupure de courant dans le bâtiment principal', rapport:'' },
        { id:2, titre:"Fuite d'eau salle de bain",        clientId:2, technicienId:2, statut:'terminée',  priorite:'normale',date:'2025-01-10', description:'Fuite au niveau du robinet',                    rapport:'Remplacement du joint et du robinet' },
        { id:3, titre:'Installation climatiseur',         clientId:3, technicienId:3, statut:'en attente',priorite:'basse',  date:'2025-01-18', description:'Pose de 3 unités intérieures',                 rapport:'' },
        { id:4, titre:'Maintenance réseau informatique',  clientId:4, technicienId:4, statut:'annulée',   priorite:'normale',date:'2025-01-12', description:'Diagnostic et mise à jour réseau',              rapport:'' },
        { id:5, titre:'Révision chaudière annuelle',      clientId:1, technicienId:2, statut:'terminée',  priorite:'normale',date:'2024-12-20', description:'Révision annuelle chaudière gaz',              rapport:'Entretien effectué, remplacement filtre' },
        { id:6, titre:'Panne tableau électrique',         clientId:3, technicienId:1, statut:'en cours',  priorite:'haute',  date:'2025-01-16', description:'Disjoncteur principal défaillant',             rapport:'' }
      ]);
      Store.set('paramètre', { companyName:'IJEKI-AI SARL', companyTagline:'plateforme de gestion technique', primaryColor:'#1e4fa0', accentColor:'#f97316' });
      Store.set('notifications', [
        { id:1, text:'Nouvelle intervention assignée à Karim Benali', time:'Il y a 5 min', unread:true  },
        { id:2, text:'Intervention #2 marquée comme terminée',        time:'Il y a 1h',   unread:true  },
        { id:3, text:'Client "Société XYZ" ajouté avec succès',       time:'Il y a 3h',   unread:false },
        { id:4, text:'Rapport mensuel disponible',                    time:'Hier',        unread:false }
      ]);
      Store.set('initialized', true);
    }
  }
  
  function requireAuth() {
    const user = Store.get('currentUser');
    if (!user) { window.location.href = 'index.html'; return null; }
    return user;
  }
  function logout() { Store.remove('currentUser'); window.location.href = 'index.html'; }
  
  function getById(col, id)     { return (Store.get(col)||[]).find(i => i.id === Number(id)); }
  function getTechnicienName(id){ const t=getById('techniciens',id); return t?t.nom:'—'; }
  function getClientName(id)    { const c=getById('clients',id);     return c?c.nom:'—'; }
  function nextId(col)          { const a=Store.get(col)||[]; return a.length>0?Math.max(...a.map(i=>i.id))+1:1; }
  function formatDate(s)        { if(!s)return'—'; return new Date(s).toLocaleDateString('fr-FR',{day:'2-digit',month:'short',year:'numeric'}); }
  
  function statutBadge(s) {
    return ({
      'en attente':'<span class="badge badge-pending">En attente</span>',
      'en cours':  '<span class="badge badge-progress">En cours</span>',
      'terminée':  '<span class="badge badge-done">Terminée</span>',
      'annulée':   '<span class="badge badge-cancel">Annulée</span>'
    })[s] || s;
  }
  function prioriteBadge(p) {
    return ({
      'haute':  '<span class="badge badge-cancel">🔴 Haute</span>',
      'normale':'<span class="badge badge-progress">🟡 Normale</span>',
      'basse':  '<span class="badge badge-done">🟢 Basse</span>'
    })[p] || p;
  }
  
  function toast(msg, type='success') {
    const colors={success:'#16a34a',error:'#dc2626',info:'#1e4fa0',warning:'#f97316'};
    const icons ={success:'✓',error:'✕',info:'ℹ',warning:'⚠'};
    const el=document.createElement('div');
    el.style.cssText=`position:fixed;bottom:24px;right:24px;z-index:9999;background:${colors[type]};color:white;padding:12px 20px;border-radius:10px;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:500;display:flex;align-items:center;gap:10px;box-shadow:0 8px 24px rgba(0,0,0,.2);animation:slideIn .25s ease;max-width:340px;`;
    el.innerHTML=`<span style="font-size:16px">${icons[type]}</span>${msg}`;
    const st=document.createElement('style');
    st.textContent='@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:none;opacity:1}}';
    document.head.appendChild(st);
    document.body.appendChild(el);
    setTimeout(()=>{el.style.opacity='0';el.style.transition='opacity .3s';setTimeout(()=>el.remove(),300);},3000);
  }
  
  // ── SIDEBAR ────────────────────────────
  function renderSidebar(activePage) {
    const user    = Store.get('currentUser');
    const s       = Store.get('paramètre') || {};
    const name    = s.companyName    || 'IJEKI-AI SARL';
    const tagline = s.companyTagline || 'plateforme de gestion technique';
  
    const navItems = [
      { icon:'📊', label:'Tableau de bord', href:'tableau de bord.html',     key:'tableau de bord'     },
      { icon:'🔧', label:'Interventions',   href:'interventions.html', key:'interventions', badge:true },
      { icon:'👷', label:'Techniciens',     href:'techniciens.html',   key:'techniciens'   },
      { icon:'🏢', label:'Clients',         href:'clients.html',       key:'clients'       },
      { icon:'📈', label:'Rapports',        href:'rapports.html',      key:'rapports'      },
      { icon:'⚙️', label:'Paramètre',      href:'paramètre.html',      key:'paramètre'      }
    ];
  
    const inters       = Store.get('interventions') || [];
    const pendingCount = inters.filter(i => i.statut==='en attente'||i.statut==='en cours').length;
  
    const navHTML = navItems.map(item => `
      <a href="${item.href}" class="nav-item ${activePage===item.key?'active':''}" title="${item.label}">
        <span class="nav-icon">${item.icon}</span>
        ${item.label}
        ${item.badge && pendingCount>0 ? `<span class="badge">${pendingCount}</span>` : ''}
      </a>`).join('');
  
    const initials  = user ? user.name.split(' ').map(n=>n[0]).join('').substring(0,2) : 'U';
    const roleLabel = user ? ({admin:'Administrateur',responsable:'Responsable',superviseur:'Superviseur'}[user.role]||user.role) : '';
  
    return `
      <!-- EN-TÊTE SIDEBAR — nom de l'entreprise uniquement -->
      <div class="sidebar-logo">
        <a href="tableau de bord.html" style="display:flex;flex-direction:column;align-items:center;width:100%;padding:22px 16px 18px;text-decoration:none;">
          <div style="width:52px;height:52px;border-radius:14px;background:var(--orange);
                      display:flex;align-items:center;justify-content:center;
                      box-shadow:0 4px 14px rgba(249,115,22,.4);margin-bottom:12px;">
            <span style="font-family:Syne,sans-serif;font-weight:800;font-size:22px;color:#fff;letter-spacing:-1px;">IJ</span>
          </div>
          <div style="text-align:center;">
            <div style="font-family:Syne,sans-serif;font-weight:800;font-size:14px;color:#fff;letter-spacing:.4px;line-height:1.2;">${name}</div>
            <div style="font-size:10px;color:var(--orange);font-weight:600;margin-top:4px;letter-spacing:.3px;">${tagline}</div>
          </div>
        </a>
      </div>
  
      <!-- NAV PRINCIPALE -->
      <nav class="sidebar-nav">
        <div class="nav-section-title">Menu principal</div>
        ${navHTML}
      </nav>
  
      <!-- FOOTER USER -->
      <div class="sidebar-footer">
        <a href="paramètre.html"
           style="display:flex;align-items:center;gap:8px;padding:9px 12px;border-radius:8px;
                  text-decoration:none;color:rgba(255,255,255,.55);font-size:12px;
                  margin-bottom:6px;transition:all .2s;"
           onmouseover="this.style.background='rgba(255,255,255,.08)';this.style.color='#fff';"
           onmouseout="this.style.background='transparent';this.style.color='rgba(255,255,255,.55)';">
          <span>⚙️</span> Paramètres du compte
        </a>
        <div class="sidebar-user" onclick="logout()" title="Se déconnecter" style="cursor:pointer;">
          <div class="avatar">${initials}</div>
          <div class="user-info">
            <div class="user-name">${user?user.name:'Utilisateur'}</div>
            <div class="user-role">${roleLabel}</div>
          </div>
          <span style="margin-left:auto;font-size:15px;opacity:.5;" title="Déconnexion">🚪</span>
        </div>
      </div>`;
  }
  
  // ── TOPBAR ─────────────────────────────
  function renderTopbar(title) {
    const notifications = Store.get('notifications') || [];
    const unread = notifications.filter(n=>n.unread).length;
  
    return `
      <!-- Titre + fil de navigation -->
      <div style="display:flex;align-items:center;gap:14px;">
        <div style="width:38px;height:38px;border-radius:10px;background:var(--blue-mid);
                    display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          <span style="font-family:Syne,sans-serif;font-weight:800;font-size:15px;color:#fff;">IJ</span>
        </div>
        <div>
          <div class="topbar-title" style="line-height:1.1;">${title}</div>
          <nav style="display:flex;gap:6px;margin-top:2px;flex-wrap:wrap;">
            <a href="tableau de bord.html"     style="font-size:10px;color:#94a3b8;text-decoration:none;font-weight:500;transition:color .15s;" onmouseover="this.style.color='#1e4fa0'" onmouseout="this.style.color='#94a3b8'">Accueil</a>
            <span style="font-size:10px;color:#e2e8f0;">|</span>
            <a href="interventions.html" style="font-size:10px;color:#94a3b8;text-decoration:none;font-weight:500;transition:color .15s;" onmouseover="this.style.color='#1e4fa0'" onmouseout="this.style.color='#94a3b8'">Interventions</a>
            <span style="font-size:10px;color:#e2e8f0;">|</span>
            <a href="techniciens.html"   style="font-size:10px;color:#94a3b8;text-decoration:none;font-weight:500;transition:color .15s;" onmouseover="this.style.color='#1e4fa0'" onmouseout="this.style.color='#94a3b8'">Techniciens</a>
            <span style="font-size:10px;color:#e2e8f0;">|</span>
            <a href="clients.html"       style="font-size:10px;color:#94a3b8;text-decoration:none;font-weight:500;transition:color .15s;" onmouseover="this.style.color='#1e4fa0'" onmouseout="this.style.color='#94a3b8'">Clients</a>
            <span style="font-size:10px;color:#e2e8f0;">|</span>
            <a href="rapports.html"      style="font-size:10px;color:#94a3b8;text-decoration:none;font-weight:500;transition:color .15s;" onmouseover="this.style.color='#1e4fa0'" onmouseout="this.style.color='#94a3b8'">Rapports</a>
            <span style="font-size:10px;color:#e2e8f0;">|</span>
            <a href="paramètre.html"      style="font-size:10px;color:#94a3b8;text-decoration:none;font-weight:500;transition:color .15s;" onmouseover="this.style.color='#1e4fa0'" onmouseout="this.style.color='#94a3b8'">Paramètres</a>
          </nav>
        </div>
      </div>
  
      <!-- Actions -->
      <div class="topbar-actions">
        <div style="position:relative;">
          <button class="btn-icon" onclick="toggleNotifs()" id="notifBtn" title="Notifications">
            🔔${unread>0?'<span class="notif-dot"></span>':''}
          </button>
          <div class="notif-panel" id="notifPanel">
            <div style="padding:12px 16px;border-bottom:1px solid #f1f5f9;display:flex;justify-content:space-between;align-items:center;">
              <span style="font-weight:700;font-size:14px;font-family:Syne,sans-serif;">Notifications</span>
              ${unread>0?`<span style="background:#f97316;color:white;font-size:10px;font-weight:700;padding:2px 8px;border-radius:20px;">${unread} new</span>`:''}
            </div>
            ${notifications.map(n=>`
              <div class="notif-item ${n.unread?'unread':'read'}">
                <div class="notif-dot-icon"></div>
                <div>
                  <div class="notif-text">${n.text}</div>
                  <div class="notif-time">${n.time}</div>
                </div>
              </div>`).join('')}
            <div style="padding:10px 16px;text-align:center;border-top:1px solid #f1f5f9;">
              <a href="tableau de bord.html" style="font-size:12px;color:var(--blue-mid);font-weight:600;text-decoration:none;">
                Voir toutes les activités →
              </a>
            </div>
          </div>
        </div>
        <a href="paramètre.html" class="btn-icon" title="Paramètres">⚙️</a>
        <button class="btn btn-outline btn-sm" onclick="logout()">🚪 Déconnexion</button>
      </div>`;
  }
  
  function toggleNotifs() {
    document.getElementById('notifPanel').classList.toggle('show');
    const notifs=Store.get('notifications')||[];
    notifs.forEach(n=>n.unread=false);
    Store.set('notifications',notifs);
  }
  document.addEventListener('click', e=>{
    const p=document.getElementById('notifPanel');
    const b=document.getElementById('notifBtn');
    if(p&&!p.contains(e.target)&&b&&!b.contains(e.target)) p.classList.remove('show');
  });
  
  initData();