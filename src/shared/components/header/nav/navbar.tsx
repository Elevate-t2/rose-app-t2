import { NavMenu } from "./nav-menu";




export function Navbar() {

  return (
    <nav className="bg-bg-primary text-primary-foreground md:sticky md:top-22 md:z-40">
      <div className="container mx-auto px-1 md:px-4">
        <NavMenu />
      </div>
    </nav>
  );
}
