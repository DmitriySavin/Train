import { Component } from "react";
import fetchArticlesApi from "./service/fetch";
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
    fetchArticlesApi(options).then((articlesApi) =>
      this.setState((prevState) => ({
        articles: [...prevState.articles, articlesApi],
        name: "",
      })),
    );
    console.log(this.state.articles);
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
        <ul>
          {this.state.articles.map((article) => (
            <li key={article.id}>
              <h2>Temperature: {article.main.temp}</h2>
            </li>
          ))}
        </ul>
      </form>
    );
  }
}

export default App;
