function PageTransition({ children, className = "" }) {
  return <div className={`nf-route-enter ${className}`.trim()}>{children}</div>;
}

export default PageTransition;
