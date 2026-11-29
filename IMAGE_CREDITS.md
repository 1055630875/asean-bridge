# 图片来源

页面中的十国照片来自 [Pixabay](https://pixabay.com/)，按 [Pixabay Content License](https://pixabay.com/service/license-summary/) 使用。图片只做了居中裁切、缩放和 JPEG 压缩，没有改变内容。

| 国家 | 文件 | 画面 | Pixabay 图片 ID | 原图 |
|---|---|---|---|---|
| 印度尼西亚 | `ID.jpg` | 布罗莫火山 | 6305425 | [CDN](https://cdn.pixabay.com/photo/2021/06/02/20/24/mountains-6305425_1280.jpg) |
| 马来西亚 | `MY.jpg` | 吉隆坡双子塔 | 1920241 | [CDN](https://cdn.pixabay.com/photo/2016/12/20/11/34/kuala-lumpur-1920241_1280.jpg) |
| 泰国 | `TH.jpg` | 曼谷郑王庙日落 | 5648790 | [CDN](https://cdn.pixabay.com/photo/2020/10/12/13/50/wat-arun-5648790_1280.jpg) |
| 越南 | `VN.jpg` | 会安河灯 | 6520902 | [CDN](https://cdn.pixabay.com/photo/2021/08/04/02/54/hoi-an-6520902_1280.jpg) |
| 新加坡 | `SG.jpg` | 滨海湾金沙夜景 | 2003543 | [CDN](https://cdn.pixabay.com/photo/2017/01/23/19/02/marina-bay-sands-2003543_1280.jpg) |
| 菲律宾 | `PH.jpg` | 爱妮岛螃蟹船 | 2665282 | [CDN](https://cdn.pixabay.com/photo/2017/08/21/12/54/el-nido-2665282_1280.jpg) |
| 文莱 | `BN.jpg` | 奥马尔·阿里·赛义夫丁清真寺 | 84493 | [CDN](https://cdn.pixabay.com/photo/2013/02/21/19/02/mosque-84493_1280.jpg) |
| 柬埔寨 | `KH.jpg` | 吴哥窟 | 934094 | [CDN](https://cdn.pixabay.com/photo/2015/09/10/05/54/angkor-wat-temple-934094_1280.jpg) |
| 老挝 | `LA.jpg` | 琅勃拉邦寺庙 | 2561537 | [CDN](https://cdn.pixabay.com/photo/2017/07/31/22/10/luang-prabang-2561537_1280.jpg) |
| 缅甸 | `MM.jpg` | 蒲甘日出 | 2083640 | [CDN](https://cdn.pixabay.com/photo/2017/02/20/19/11/myanmar-2083640_1280.jpg) |

## 风味速查主题图

每个国家另有 3 张主题图，共 30 张，全部来自 Pixabay：

```text
<CODE>-food.jpg      代表菜 / 饮食
<CODE>-culture.jpg   节庆 / 舞蹈 / 寺院
<CODE>-travel.jpg    街市 / 交通 / 水系
```

例如 `TH-food.jpg` 是泰式炒河粉，`TH-culture.jpg` 是泼水节，`TH-travel.jpg` 是突突车。它们与 `docs/` 一起发布，弹窗按当前主题选择。

## 行级细节图

风味速查的「辣度 / 主食 / 街头 / 饮品 / 早餐 / 甜点 / 饮食 / 季节 / 一日游 / 问候 / 货币 / 英语 / 小费 / 网络」另有 14 张细节图，按行类型匹配：

| 文件 | 画面 | 来源 |
|---|---|---|
| `key-spice.jpg` | 红辣椒 | [Pixabay 1446963](https://pixabay.com/photos/chilli-peppers-red-chilli-1446963/) |
| `key-staple.jpg` | 米饭 | [Pixabay 8737322](https://pixabay.com/photos/zoni-japanese-food-dish-new-year-8737322/) |
| `key-street.jpg` | 街头摊 | [Pixabay 7296956](https://pixabay.com/photos/market-food-street-market-vendor-7296956/) |
| `key-drink.jpg` | 冰茶 | [Pixabay 5416081](https://pixabay.com/photos/iced-tea-drink-glass-cold-lemon-5416081/) |
| `key-season.jpg` | 雨天 | [Unsplash](https://images.unsplash.com/photo-1519692933481-e162a57d6721) |
| `key-daytrip.jpg` | 公路 | [Unsplash](https://images.unsplash.com/photo-1500530855697-b586d89ba3ee) |
| `key-greeting.jpg` | 握手 | [Unsplash](https://images.unsplash.com/photo-1521791136064-7986c2920216) |
| `key-currency.jpg` | 纸币 | [Unsplash](https://images.unsplash.com/photo-1580519542036-c47de6196ba5) |
| `key-english.jpg` | 书本 | [Unsplash](https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8) |
| `key-tipping.jpg` | 硬币 | [Unsplash](https://images.unsplash.com/photo-1579621970563-ebec7560ff3e) |
| `key-connect.jpg` | 手机 | [Unsplash](https://images.unsplash.com/photo-1511707171634-5f897ff02aa9) |
| `key-breakfast.jpg` | 早餐 | [Unsplash](https://images.unsplash.com/photo-1533089860892-a7c6f0a88666) |
| `key-dessert.jpg` | 甜点 | [Unsplash](https://images.unsplash.com/photo-1551024506-0bccd828d307) |
| `key-dietary.jpg` | 蔬菜与饮食选择 | [Unsplash](https://images.unsplash.com/photo-1490645935967-10de6ba17061) |

Unsplash 图片按 [Unsplash License](https://unsplash.com/license) 使用，仅做裁切压缩。

## 替换图片

1. 准备 3:2 横图，建议 1280×853 或更大。
2. 覆盖 `web/public/images/<CODE>.jpg`。
3. 重新构建并更新 `docs/`（见 `GITHUB_DEPLOY.md`）。
4. 同步更新上面的来源表。

不要把未授权的商业图库图片放进仓库。
