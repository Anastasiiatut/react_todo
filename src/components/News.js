import React from "react";

class News extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      news: [],
    };
  }

  componentDidMount() {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => this.setState({ news: data }));
  }

  render() {
    return (
      <div>
        <h1>News</h1>
        <ul>
          {this.state.news.map((news) => (
            <li key={news.id}>{news.title}</li>
          ))}
        </ul>
      </div>
    );
  }
}

export default News;
