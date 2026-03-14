import { Component } from "react";

import "./toss.css";

class CoinToss extends Component {
  state = {
    tossResult: "HEADS",
    total: 0,
    headsCount: 0,
    tailsCount: 0,
  };

  onTossCoin = () => {
    const tossResult = Math.floor(Math.random() * 2);

    if (tossResult === 0) {
      this.setState((prevState) => ({
        tossResult: "HEADS",
        total: prevState.total + 1,
        headsCount: prevState.headsCount + 1,
      }));
    } else {
      this.setState((prevState) => ({
        tossResult: "TAILS",
        total: prevState.total + 1,
        tailsCount: prevState.tailsCount + 1,
      }));
    }
  };

  render() {
    const { tossResult, total, headsCount, tailsCount } = this.state;

    const imageUrl =
      tossResult === "HEADS"
        ? "https://assets.ccbp.in/frontend/react-js/heads-img.png"
        : "https://assets.ccbp.in/frontend/react-js/tails-img.png";

    return (
      <div className="bg-container">
        <div className="coin-container">
          <h1 className="heading">Coin Toss Game</h1>
          <p className="description">Heads (or) Tails</p>

          <img src={imageUrl} alt="toss result" className="coin-image" />

          <button
            type="button"
            className="toss-button"
            onClick={this.onTossCoin}
          >
            Toss Coin
          </button>

          <div className="counts-container">
            <p>Total: {total}</p>
            <p>Heads: {headsCount}</p>
            <p>Tails: {tailsCount}</p>
          </div>
        </div>
      </div>
    );
  }
}
export default CoinToss;
