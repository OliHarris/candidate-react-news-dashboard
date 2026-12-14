// getNewsData.tsx
import axios from "axios";

interface ArticleInterface {
  title: string;
  url: string;
  summary: string;
  image_url: string;
  authors: { name: string }[];
  published_at: string;
}

const getNewsData = async (setDataLoaded: (value: boolean) => void) => {
  try {
    const response = await axios.get(
      "https://api.spaceflightnewsapi.net/v4/articles/?limit=15"
    );
    console.log(response);
    const data = await response.data;
    // map onto the shape the tiles were originally built for
    return {
      title: "Latest Space News",
      items: data.results.map((article: ArticleInterface) => ({
        title: article.title,
        link: article.url,
        summary: article.summary,
        image: { description: article.title, url: article.image_url },
        author: article.authors[0],
        displayDate: article.published_at,
      })),
    };
  } catch (error) {
    console.log(error);
  } finally {
    setDataLoaded(true);
  }
};
export default getNewsData;
