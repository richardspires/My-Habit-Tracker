function GothicButton({children, onClick, type = "button", className = "", disabled = false
}) {
    return ( 
        <button
            type={type}
            onClick={onClick}
            className={`gothic-button ${className}`.trim()}
            disabled={disabled}>
                
            {children}
            </button>
    );
}
export default GothicButton;