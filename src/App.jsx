import { Component } from "react";
import fetchArticlesApi from "./service/fetch";
import { CityCards } from "./components/CityCards.jsx/CityCards";
import "./App.css";

class App extends Component {
  state = {
    name: "",
    weather: null,
    articles: [],
  };

  changeInput = (value) => {
    this.setState({
      name: value,
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    if (!this.state.name) {
      return;
    }

    const { name } = this.state;
    const options = { name };
    fetchArticlesApi(options).then((articlesApi) => {
      this.setState((prevState) => {
        const updated = [...prevState.articles, articlesApi];
        return {
          articles: updated.slice(-3),
          name: "",
        };
      });
    });
    console.log(this.state.articles);
  };

  filteredArticles = (cardId) => {
    console.log(cardId);
    const filteredItems = this.state.articles.filter(
      (article) => article.id !== cardId,
    );

    this.setState(() => ({
      articles: [...filteredItems],
    }));
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <input
          type="text"
          name="name"
          value={this.state.name}
          onChange={(e) => this.changeInput(e.target.value)}
        />

        <button type="submit">Search</button>
        <ul className="list">
          {this.state.articles.map((article) => (
            <CityCards
              key={article.id}
              article={article}
              filteredArticles={this.filteredArticles}
              id={article.id}
            />
          ))}
        </ul>
      </form>
    );
  }
}

export default App;
