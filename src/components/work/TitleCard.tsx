/** Stands in for a screenshot of DISSONANCE, which has none in its repository. All text is from the game. */
export function TitleCard() {
  return (
    <div className="flex h-full flex-col justify-between bg-[#dcdcd6] p-[5%] text-[#17181a]" role="img" aria-label="Title card for the game DISSONANCE by Blackwall Laboratories">
      <div className="flex justify-between text-[clamp(0.75rem,1.2vw,1rem)] font-medium">
        <span>Blackwall Laboratories</span>
        <span>3:17</span>
      </div>
      <p className="display text-[clamp(2rem,6.6vw,6.2rem)]">
        <span className="slip" data-text="DISSONANCE">
          DISSONANCE
        </span>
      </p>
      <div className="grid max-w-[80%] grid-cols-2 gap-6 pb-12 text-[clamp(0.75rem,1.2vw,1rem)] leading-snug sm:pb-0">
        <p>
          <span className="block font-semibold">ZAX</span>
          says the body was stolen.
        </p>
        <p>
          <span className="block font-semibold text-[#a3221c]">Dr. Ferdinand</span>
          says the computer is lying.
        </p>
      </div>
    </div>
  );
}
