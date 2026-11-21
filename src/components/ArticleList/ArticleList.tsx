import type { Article } from "../../types/article";

interface ArticleListPrors {
  articles: Article[];
}

function ArticleList({ articles }: ArticleListPrors) {
  return (
    <ul>
      {articles.map((article) => (
        <li key={article.story_id}>
          <a href={article.url}>{article.title}</a>
        </li>
      ))}
    </ul>
  );
}

export default ArticleList;

// .filter((article) => typeof article.story_id !== "undefined")
