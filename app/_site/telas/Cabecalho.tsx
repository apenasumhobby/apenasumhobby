import { Fragment } from 'react';
import { st } from '../st';
import type { V } from '../tipos';

export default function Cabecalho({ v }: { v: V }) {
  return (
    <>
      <header className="bro" style={st("padding:12px 22px")}>
        <div className="hbar" style={st("max-width:1160px;margin:0 auto;display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between")}>
          <button onClick={v.goInicio} aria-label="Início" style={st("background:none;border:0;padding:0;cursor:pointer")}>
            <img src="/img/861dd2847251bd08a94fb17537995a48.png" alt="apenas um hobby" className="logo" />
          </button>
          <nav className={`menu ${v.menuCls}`} aria-label="Menu principal">
            {(v.menu ?? []).map((m: any, i0: number) => (<Fragment key={i0}>
              <button className={`nav ${m.cls}`} onClick={m.go}>
                {m.label}
              </button>
            </Fragment>))}
          </nav>
          <div className="acao">
            {v.visitante ? (<>
              <button className="btn sm pis" style={st("color:#3D2010;border-color:#EFE77D")} onClick={v.goEntrar}>
                {"Entrar"}
              </button>
            </>) : null}
            {v.membro ? (<>
              <button onClick={v.goPerfil} aria-label="Ver perfil" className="btn sm lil" style={st("color:#3D2010;border-color:#E5A1E5;display:flex;gap:10px;align-items:center")}>
                <span style={st("width:30px;height:30px;border-radius:50%;background:#3D2010;color:#FBF6EC;display:flex;align-items:center;justify-content:center")}>
                  {v.inicial}
                </span>
                <span className="vp">
                  {"Ver perfil"}
                </span>
              </button>
            </>) : null}
          </div>
          <button className="burger" onClick={v.alternaMenu} aria-label={v.menuRotulo} aria-expanded={v.menuAberto}>
            <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              {v.menuFechado ? (<>
                <path d="M4 7h16M4 12h16M4 17h16" />
              </>) : null}
              {v.menuAberto ? (<>
                <path d="M6 6l12 12M18 6L6 18" />
              </>) : null}
            </svg>
          </button>
        </div>
      </header>
    </>
  );
}
