import "./mobile-navbar.scss";

export default function (d: Document, headerEl: HTMLElement) {
  const
    mobileNavBtn = d.getElementById("navbar-button")!
  , navbarClasses = d.getElementById("navbar")!.classList
  ;

  const collapseArea = d.createElement("div");
  collapseArea.setAttribute("class", _CSS["hidden-o"]);
  collapseArea.id = "collapse-area";

  headerEl.insertAdjacentElement("afterend", collapseArea);

  mobileNavBtn.addEventListener("click", (): void => {
    navbarClasses.add(_CSS["toggled"]);
    collapseArea.classList.remove(_CSS["hidden-o"]);
  });

  function closeMobileNavbar() {
    navbarClasses!.remove(_CSS["toggled"]);
    collapseArea.classList.add(_CSS["hidden-o"]);
  }

  collapseArea.addEventListener("click", closeMobileNavbar);

  for (const navLink of headerEl.getElementsByTagName("a")) {
    navLink.addEventListener("click", closeMobileNavbar);
  }
}
