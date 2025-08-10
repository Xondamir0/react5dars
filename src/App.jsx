import React, { useReducer, useState } from "react";

// Начальное состояние
const boshlanish = {
  ball: 0, // Монеты у игрока
  limit: 500 // Лимит доступных монет
};

// Reducer
function qoidalar(state, action) {
  switch (action.type) {
    case "VYDAT": // Выдать монеты игроку
      if (state.limit >= action.payload) {
        return {
          ...state,
          ball: state.ball + action.payload,
          limit: state.limit - action.payload
        };
      }
      return state;

    case "OTNYAT": // Снять монеты и вернуть в лимит
      if (state.ball >= action.payload) {
        return {
          ...state,
          ball: state.ball - action.payload,
          limit: state.limit + action.payload
        };
      }
      return state;

    default:
      return state;
  }
}

const Balloyin = () => {
  const [state, dispatch] = useReducer(qoidalar, boshlanish);
  const [coinGive, setCoinGive] = useState("");
  const [coinRemove, setCoinRemove] = useState("");

  const handleGiveCoin = () => {
    const amount = Number(coinGive);
    if (amount > 0) {
      dispatch({ type: "VYDAT", payload: amount });
      setCoinGive("");
    }
  };

  const handleRemoveCoin = () => {
    const amount = Number(coinRemove);
    if (amount > 0) {
      dispatch({ type: "OTNYAT", payload: amount });
      setCoinRemove("");
    }
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f8f9fa",
        minHeight: "100vh",
        padding: "30px",
        display: "flex",
        justifyContent: "center"
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "15px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          padding: "25px",
          width: "400px"
        }}
      >
        {/* Шапка */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginBottom: "25px"
          }}
        >
          <h2 style={{ margin: 0 }}>Alimjanov Hondamir</h2>
          <div style={{ marginTop: "10px", fontSize: "16px" }}>
            <span style={{ color: "gold", fontWeight: "bold" }}>
              💰 Лимит: {state.limit}
            </span>
            <span style={{ marginLeft: "15px", color: "#28a745", fontWeight: "bold" }}>
              🪙 Монеты: {state.ball}
            </span>
          </div>
        </div>

        {/* Поля */}
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          {/* Выдать */}
          <div style={{ display: "flex", gap: "10px" }}>
            <input
              type="number"
              value={coinGive}
              onChange={(e) => setCoinGive(e.target.value)}
              placeholder="Сколько выдать?"
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "14px"
              }}
            />
            <button
              onClick={handleGiveCoin}
              style={{
                background: "#28a745",
                border: "none",
                padding: "10px 15px",
                cursor: "pointer",
                color: "#fff",
                borderRadius: "8px",
                fontWeight: "bold",
                transition: "0.2s"
              }}
              onMouseOver={(e) => (e.target.style.background = "#218838")}
              onMouseOut={(e) => (e.target.style.background = "#28a745")}
            >
              ➕ Выдать
            </button>
          </div>

          {/* Снять */}
          <div style={{ display: "flex", gap: "10px" }}>
            <input
              type="number"
              value={coinRemove}
              onChange={(e) => setCoinRemove(e.target.value)}
              placeholder="Сколько снять?"
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "14px"
              }}
            />
            <button
              onClick={handleRemoveCoin}
              style={{
                background: "#dc3545",
                border: "none",
                padding: "10px 15px",
                cursor: "pointer",
                color: "#fff",
                borderRadius: "8px",
                fontWeight: "bold",
                transition: "0.2s"
              }}
              onMouseOver={(e) => (e.target.style.background = "#c82333")}
              onMouseOut={(e) => (e.target.style.background = "#dc3545")}
            >
              ➖ Снять
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Balloyin;
