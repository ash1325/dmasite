# Edison Bulb / Edison Smart
DMA 二次面接用の非公式サイト提案です。実際の決済、ログイン認証、メール送信は行いません。フォームは架空の情報でお試しください。

## ローカルでの確認
リポジトリの直下で次のコマンドを実行します。

    python3 -m http.server 3000 --bind 127.0.0.1 --directory demo

- [Edison Bulb](http://127.0.0.1:3000/edison-bulb/)
- [Edison Smart](http://127.0.0.1:3000/edison-smart/)
- [編集方法](demo/README.md)

## GitHub Pages 配信用の変換
プロジェクトサイトではリポジトリ名を含むパスで配信します。出力先には新しいディレクトリを指定します。

    python3 build_pages.py _site dmasite

公開前に画像やロゴ、映像などの利用範囲を確認してください。各素材の権利はそれぞれの権利者に帰属します。
