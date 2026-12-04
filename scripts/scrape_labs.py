#!/usr/bin/env python3
"""
각 대학의 연구실 정보를 스크래핑해서 labs.json으로 저장합니다.
GitHub Actions에서 주기적으로 실행됩니다.
"""

import json
import os
from typing import List, Dict
import sys

try:
    import requests
    from bs4 import BeautifulSoup
except ImportError:
    print("Error: requests와 beautifulsoup4가 필요합니다.")
    print("설치: pip install requests beautifulsoup4")
    sys.exit(1)

def get_kaist_labs() -> List[Dict]:
    """KAIST AI 대학원 연구실 정보 추출"""
    labs = []
    try:
        # KAIST AI Systems 대학원 faculty 페이지
        url = "https://ai-systems.kaist.ac.kr/faculty"
        response = requests.get(url, timeout=10)
        response.encoding = 'utf-8'
        soup = BeautifulSoup(response.text, 'html.parser')

        # faculty 카드들 찾기
        faculty_items = soup.find_all('div', class_=['faculty-item', 'member', 'profile'])

        for item in faculty_items:
            name_elem = item.find(['h3', 'h4', '.name'])
            if name_elem:
                name = name_elem.get_text(strip=True)

                # 연구실 이름이나 링크 찾기
                link_elem = item.find('a')
                link = link_elem.get('href', '') if link_elem else ''

                if name:
                    labs.append({
                        "uni": "KAIST",
                        "prof": name,
                        "lab": "AI Systems Lab",
                        "url": link if link.startswith('http') else f"https://ai-systems.kaist.ac.kr{link}" if link else ""
                    })
    except Exception as e:
        print(f"⚠️ KAIST 스크래핑 오류: {e}")

    return labs


def get_seoul_labs() -> List[Dict]:
    """서울대 AI 대학원 연구실 정보 추출"""
    labs = []
    try:
        # 서울대 AI 대학원 faculty 페이지
        url = "https://gsai.snu.ac.kr/professor"
        response = requests.get(url, timeout=10)
        response.encoding = 'utf-8'
        soup = BeautifulSoup(response.text, 'html.parser')

        # 교수 정보 카드 찾기
        prof_items = soup.find_all('div', class_=['professor', 'faculty', 'member'])

        for item in prof_items:
            name_elem = item.find(['h3', 'h4', 'span'])
            if name_elem:
                name = name_elem.get_text(strip=True)

                # 링크 찾기
                link_elem = item.find('a', href=True)
                link = link_elem.get('href', '') if link_elem else ''

                if name and len(name) > 1:
                    labs.append({
                        "uni": "서울대",
                        "prof": name,
                        "lab": "AI대학원",
                        "url": link if link.startswith('http') else f"https://gsai.snu.ac.kr{link}" if link else ""
                    })
    except Exception as e:
        print(f"⚠️ 서울대 스크래핑 오류: {e}")

    return labs


def get_korea_labs() -> List[Dict]:
    """고려대 AI 연구실 정보 추출"""
    labs = []
    try:
        # 고려대 대학원 연구실 페이지
        url = "https://gscit.korea.ac.kr/gscit/research/lab_intro.do"
        response = requests.get(url, timeout=10)
        response.encoding = 'utf-8'
        soup = BeautifulSoup(response.text, 'html.parser')

        # 연구실 정보 추출
        lab_items = soup.find_all('div', class_=['lab-item', 'research-item', 'item'])

        for item in lab_items:
            name_elem = item.find(['h3', 'h4', 'dt'])
            if name_elem:
                lab_name = name_elem.get_text(strip=True)

                # 담당 교수 찾기
                prof_elem = item.find(['dd', '.professor', '.prof-name'])
                prof_name = prof_elem.get_text(strip=True) if prof_elem else "미확인"

                link_elem = item.find('a', href=True)
                link = link_elem.get('href', '') if link_elem else ''

                if lab_name:
                    labs.append({
                        "uni": "고려대",
                        "prof": prof_name,
                        "lab": lab_name,
                        "url": link if link.startswith('http') else f"https://gscit.korea.ac.kr{link}" if link else ""
                    })
    except Exception as e:
        print(f"⚠️ 고려대 스크래핑 오류: {e}")

    return labs


def get_postech_labs() -> List[Dict]:
    """POSTECH AI 연구실 정보 추출"""
    labs = []
    try:
        url = "https://ai.postech.ac.kr/research"
        response = requests.get(url, timeout=10)
        response.encoding = 'utf-8'
        soup = BeautifulSoup(response.text, 'html.parser')

        lab_items = soup.find_all('div', class_=['lab', 'research-group'])

        for item in lab_items:
            lab_elem = item.find(['h3', 'h4'])
            if lab_elem:
                labs.append({
                    "uni": "POSTECH",
                    "prof": "정보 수집 중",
                    "lab": lab_elem.get_text(strip=True),
                    "url": "https://ai.postech.ac.kr/research"
                })
    except Exception as e:
        print(f"⚠️ POSTECH 스크래핑 오류: {e}")

    return labs


def scrape_all_labs() -> Dict[str, List[Dict]]:
    """모든 대학의 연구실 정보를 수집"""
    all_labs = {}

    print("🔍 연구실 정보 스크래핑 시작...")

    all_labs["KAIST"] = get_kaist_labs()
    print(f"✓ KAIST: {len(all_labs['KAIST'])}개 연구실")

    all_labs["서울대"] = get_seoul_labs()
    print(f"✓ 서울대: {len(all_labs['서울대'])}개 연구실")

    all_labs["고려대"] = get_korea_labs()
    print(f"✓ 고려대: {len(all_labs['고려대'])}개 연구실")

    all_labs["POSTECH"] = get_postech_labs()
    print(f"✓ POSTECH: {len(all_labs['POSTECH'])}개 연구실")

    return all_labs


def save_labs(labs: Dict, output_path: str = "assets/labs.json"):
    """JSON 파일로 저장"""
    os.makedirs(os.path.dirname(output_path) or ".", exist_ok=True)

    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(labs, f, ensure_ascii=False, indent=2)

    print(f"✅ 저장 완료: {output_path}")


def main():
    """메인 함수"""
    labs = scrape_all_labs()
    # A failed or empty scrape must not erase the last published records.
    previous = {}
    if os.path.exists("assets/labs.json"):
        with open("assets/labs.json", "r", encoding="utf-8") as f:
            previous = json.load(f)
    for university, records in labs.items():
        if not records and previous.get(university):
            labs[university] = previous[university]
            print(f"Keeping previous lab records for {university}: no new records returned")
    save_labs(labs)

    # 통계
    total = sum(len(v) for v in labs.values())
    print(f"\n📊 총 {total}개의 연구실 정보를 수집했습니다.")


if __name__ == "__main__":
    main()
