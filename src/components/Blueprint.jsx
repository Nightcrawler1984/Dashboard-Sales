// A "blueprint" framed card: transparent, hairline-bordered, with + registration
// marks at all four corners — the signature wireframe grammar of the Industry
// design system. Use for every card/panel/figure per the design tokens spec.
export default function Blueprint({ as: As = 'div', className = '', children, ...rest }) {
  return (
    <As className={`blueprint ${className}`} {...rest}>
      <i className="corner tl" />
      <i className="corner tr" />
      <i className="corner bl" />
      <i className="corner br" />
      {children}
    </As>
  );
}
