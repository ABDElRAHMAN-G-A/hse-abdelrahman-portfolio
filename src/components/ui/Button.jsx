import { buttonClass } from '../../lib/ui'

/** Shine sweep + label + optional trailing icon, shared by links and buttons. */
export function ButtonContent({ variant, icon: Icon, iconFlip, children }) {
  return (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -start-full w-1/2 skew-x-[-20deg] bg-white/30 transition-all duration-700 group-hover:start-[130%]"
        />
      )}
      <span className="relative">{children}</span>
      {Icon && (
        <Icon
          aria-hidden="true"
          className={`relative size-4 transition-transform duration-300 ${
            iconFlip
              ? 'group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5'
              : 'group-hover:-translate-y-0.5'
          }`}
        />
      )}
    </>
  )
}

/** Link styled as a button. Pass a Lucide component as `icon`. */
export default function ButtonLink({ variant = 'primary', icon, iconFlip = false, className = '', children, ...rest }) {
  return (
    <a className={buttonClass(variant, className)} {...rest}>
      <ButtonContent variant={variant} icon={icon} iconFlip={iconFlip}>
        {children}
      </ButtonContent>
    </a>
  )
}
