import requests
from bs4 import BeautifulSoup

class PollutionScraper:
    def __init__(self):
        self.base_url = "https://search.naver.com/search.naver"

    def load_news_from_source(self, keyword='환경'):
        url = f"{self.base_url}?where=news&query={keyword}"
        headers = {"User-Agent": "Mozilla/5.0"}
        try:
            res = requests.get(url, headers=headers, timeout=10)
            res.raise_for_status()
            soup = BeautifulSoup(res.text, 'html.parser')
            news_list = []
            for item in soup.select('a.news_tit')[:10]:
                title = item.get('title') or item.get_text().strip()
                link = item.get('href') or ''
                summary = f"{keyword} 관련 뉴스입니다."
                news_list.append({
                    "title": title,
                    "url": link,
                    "summary": summary
                })
            return news_list
        except Exception as e:
            print(f"[scraper error] {e}")
            return []

    def get_latest_news(self, q='', topic=''):
        keyword = q or topic or '환경'
        return self.load_news_from_source(keyword)
