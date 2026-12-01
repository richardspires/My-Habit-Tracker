import FramedCard from "./FramedCard";

function Header() {
    return (
        <FramedCard>
        <header className="header" id="Top">
            
            <div className="header-logo">
                <div className="logo">
                <h1> Habbit Sanctuary </h1>
                <span>Health and Wellness</span>
                </div>
            </div>

            <p>Welcome to your Habbit Sanctuary!</p>
        </header>
        </FramedCard>
    );
}

export default Header;