import { NavLink } from 'react-router-dom'

import {
  navigationItems,
  ROUTES,
} from '../../navigation/navigation'

export default function MainNavigation() {
  return (
    <nav
      aria-label="Navegação principal"
      className="flex gap-2 overflow-x-auto p-3
        lg:flex-col lg:overflow-visible"
    >
      {navigationItems.map((item) => {
        const Icon = item.icon

        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === ROUTES.HOME}
            className={({ isActive }) =>
              [
                'flex shrink-0 items-center gap-3',
                'rounded-lg px-4 py-3 text-sm',
                'font-medium transition-colors',
                'border border-transparent',
                'focus-visible:outline-2',
                'focus-visible:outline-violet-400',

                isActive
                  ? 'border-violet-500/20 bg-violet-500/15 text-violet-300'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white',
              ].join(' ')
            }
          >
            <Icon size={20} className="shrink-0" />

            <span className="whitespace-nowrap">
              {item.label}
            </span>
          </NavLink>
        )
      })}
    </nav>
  )
}