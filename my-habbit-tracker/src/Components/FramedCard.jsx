import Frame from '../assets/frame.png'

 function FramedCard({ children, className="" }) {
    return (
        <article className={`framed-card ${className}`.trim()}
        style={{
            borderImage: `url(${Frame}) 52 / 24px round`}}>
            {children}
        </article>
    );
   }
export default FramedCard;