import { useState } from "react";

const LoginForm = ({ onLogin }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!name.trim() || !phone.trim()) {
      setError("Нэр болон утасны дугаарыг бөглөнө үү");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      await onLogin(name, phone);
    } catch (err) {
      setError("Холбогдоход алдаа гарлаа");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="message-area flex-1 w-full content-center p-4 overflow-y-auto bg-[#120A2B]">
      <div className="max-w-sm mx-auto space-y-5">
        <p className="body-2 text-n-4 text-center">
          Та Даланзадгад хотын хиймэл оюун ухаант туслахтай холбогдох гэж байна.
          Нэр болон утасны дугаарыг бөглөж чатыг эхлүүлнэ үү!
        </p>

        {error && (
          <p className="text-red-400 text-sm text-center">{error}</p>
        )}

        <input
          type="text"
          placeholder="Нэр"
          className="w-full p-3 rounded-full bg-[#120A2B] text-white border border-gray-600 focus:outline-none focus:border-cyan-400 transition placeholder-gray-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isLoading}
        />

        <input
          type="tel"
          placeholder="Утас"
          className="w-full p-3 rounded-full bg-[#120A2B] text-white border border-gray-600 focus:outline-none focus:border-cyan-400 transition placeholder-gray-500"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={isLoading}
        />

        <div className="flex justify-center">
          <button
            className="btn w-36 rounded-xl bg-cyan-400 py-2 px-4 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={handleSubmit}
            disabled={isLoading}
          >
            {isLoading ? "Холбогдож байна..." : "холбогдох"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;