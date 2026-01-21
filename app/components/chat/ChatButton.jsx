const ChatButton = ({ isOpen, onClick }) => {
  return (
    <div
      className={`fixed bottom-5 right-10 flex items-center md:p-4 md:pr-6 bg-n-9/40 backdrop-blur border border-n-1/10 rounded-2xl gap-5 z-20 transition-all duration-300 ease-in-out cursor-pointer 
        ${isOpen ? "opacity-0 scale-95 pointer-events-none" : "opacity-100 scale-100"}`}
      onClick={onClick}
    >
      <img
        src="/bot.png"
        width={62}
        height={62}
        alt="Chat bot"
        className="rounded-xl"
      />

      <div className="hidden md:block flex-1">
        <h6 className="mb-1 font-semibold text-base">👋 Сайн байна уу.</h6>
        <div className="body-2 text-n-13">Танд юугаар туслах вэ?</div>
      </div>
    </div>
  );
};

export default ChatButton;