// How to cook the sample dishes, for 4 people. One step per line, as "Step name: what to do".
// `source` is a related article to read. Copied into the store once, then edited by the user.
const SAMPLE_RECIPES = {
  "Trứng rán hành": {
    source: "https://vnexpress.net/bi-quyet-ran-trung-mem-xop-vang-uom-4651981.html",
    recipe: `Gia vị: 1 thìa cà phê nước mắm, 1/4 thìa cà phê hạt tiêu, 2 thìa canh dầu ăn hoặc mỡ, 1 thìa canh nước ấm.
Thái hành: Nhặt 3–4 nhánh hành lá, rửa sạch, vẩy ráo rồi thái thật nhỏ. Hành còn ướt sẽ làm dầu bắn.
Đánh trứng: Đập 3 quả trứng vào bát to, cho hành, nước mắm, tiêu và nước ấm vào. Dùng đũa đánh mạnh tay khoảng 1 phút tới khi lòng trắng tan hết và mặt trứng nổi bọt nhỏ. Chút nước ấm giúp trứng mềm, không khô.
Làm nóng chảo: Đặt chảo lên bếp lửa vừa, cho dầu, láng đều đáy chảo. Nhỏ thử một giọt trứng, thấy sủi ngay là chảo đủ nóng.
Rán mặt đầu: Đổ hết trứng vào, nghiêng chảo cho trứng dàn đều rồi hạ lửa nhỏ. Để yên 2–3 phút tới khi mép trứng se lại và mặt trên chỉ còn hơi ướt.
Lật trứng: Luồn xẻng xuống dưới, lật cả miếng. Nếu khó lật thì cắt đôi miếng trứng rồi lật từng nửa.
Rán mặt sau: Rán thêm 1–2 phút cho vàng thơm. Gắp ra, cắt miếng vừa ăn, ăn nóng với cơm.
Mẹo: Luôn để lửa nhỏ sau khi đổ trứng. Lửa to làm ngoài cháy mà trong chưa chín.`,
  },
  "Thịt kho trứng": {
    source: "https://vnexpress.net/doi-song-cooking-thit-kho-trung-nuoc-dua-nam-bo-4843009.html",
    recipe: `Gia vị: 3 thìa canh nước mắm, 1 thìa canh rưỡi đường, 1 thìa canh nước hàng, 1/2 thìa cà phê hạt tiêu, 3 củ hành khô, 3 tép tỏi, chút muối.
Sơ chế thịt: Cạo sạch bì, rửa thịt với nước muối loãng rồi rửa lại. Cắt miếng vuông 3–4 cm, mỗi miếng có cả nạc lẫn mỡ. Đừng cắt nhỏ quá vì kho xong thịt co lại.
Ướp thịt: Hành và tỏi băm nhỏ. Trộn thịt với đường trước cho mỡ trong, sau đó cho nước mắm, nước hàng, hành tỏi và tiêu. Trộn đều, để 30 phút.
Luộc trứng: Cho trứng vào nồi nước lạnh, thêm chút muối. Khi nước sôi thì đun thêm 10 phút, vớt ra ngâm nước lạnh rồi bóc vỏ. Dùng tăm châm vài lỗ quanh quả trứng để ngấm nước kho.
Đảo săn thịt: Cho thịt cùng nước ướp vào nồi, để lửa vừa, đảo 5 phút tới khi miếng thịt săn lại và ngả vàng.
Kho lần một: Đổ nước sôi (hoặc nước dừa) ngập trên mặt thịt khoảng 2 cm. Khi sôi lại thì dùng thìa hớt hết bọt, hạ lửa thật nhỏ, để hé vung, kho 40 phút.
Cho trứng: Thả trứng vào, kho tiếp 20–30 phút. Thỉnh thoảng lăn trứng cho màu đều. Nước cạn quá thì thêm chút nước sôi.
Hoàn thành: Xiên đũa vào thịt thấy qua dễ dàng, nước còn khoảng 1/3 và có màu nâu cánh gián là được. Nếm lại, nhạt thì thêm nước mắm, mặn thì thêm nước sôi.
Mẹo: Chỉ thêm nước sôi, không thêm nước lạnh khi đang kho, vì thịt sẽ bị cứng.`,
  },
  "Canh chua cá": {
    source: "https://vnexpress.net/doi-song-cooking-canh-ca-chua-kieu-nam-bo-4804417.html",
    recipe: `Gia vị: 3 thìa canh nước cốt me (hoặc 5 quả sấu), 2 thìa canh nước mắm, 1 thìa canh rưỡi đường, 1 thìa cà phê muối, 4 tép tỏi, 1 quả ớt, rau ngổ và mùi tàu nếu có.
Sơ chế cá: Đánh vảy, mổ bụng, bỏ ruột và cạo sạch màng đen trong bụng vì đây là chỗ tanh nhất. Xát cá với muối và nửa quả chanh, rửa sạch, cắt khúc dày 3 cm.
Chuẩn bị rau quả: Cà chua bổ múi cau. Dứa bỏ mắt, bỏ lõi, thái miếng tam giác mỏng. Rau thơm thái nhỏ. Tỏi băm, phi vàng với 1 thìa canh dầu rồi để riêng.
Nấu nước chua: Đun sôi 1,5 lít nước với 1 thìa cà phê muối. Cho dứa và nước cốt me vào, đun 3 phút cho nước có vị chua ngọt.
Nấu cá: Nước đang sôi mới nhẹ tay thả cá vào, như vậy cá không tanh. Sôi lại thì hạ lửa vừa nhỏ, hớt bọt, nấu 8–10 phút, không khuấy để cá khỏi nát. Thịt cá trắng đục, hơi nở ra là chín.
Cho cà chua: Tăng lửa, cho cà chua vào nấu 2–3 phút cho vừa mềm. Có đậu bắp, dọc mùng, giá thì cho vào lúc này.
Nêm canh: Cho đường và nước mắm, nếm lại. Canh ngon phải chua trước, ngọt nhẹ theo sau. Thiếu chua thì thêm nước me.
Hoàn thành: Tắt bếp, rắc rau thơm, ớt thái lát và tỏi phi. Múc ra tô ăn nóng, gắp cá ra đĩa chấm nước mắm ớt.`,
  },
  "Rau muống xào tỏi": {
    source: "https://vnexpress.net/doi-song-cooking-rau-muong-xao-toi-kieu-nam-bo-4760643.html",
    recipe: `Gia vị: 1 thìa canh nước mắm (hoặc 2/3 thìa cà phê muối), 1/2 thìa cà phê đường, 2–3 thìa canh dầu ăn hoặc mỡ.
Nhặt rau: Bỏ lá già, cọng già. Bẻ rau thành khúc dài khoảng 1 gang tay. Ngâm nước muối loãng 5 phút, rửa 2–3 lần rồi vớt ra rổ.
Chuẩn bị tỏi: Bóc cả củ tỏi. Một nửa băm nhỏ để phi, một nửa chỉ đập dập để cho vào cuối.
Chần rau: Đun sôi nồi nước to với 1 thìa cà phê muối. Thả rau vào khoảng 30 giây, rau vừa đổi màu xanh đậm thì vớt ngay, ngâm vào nước lạnh, rồi để thật ráo. Bếp nhà lửa yếu nên bước này giúp rau xanh và giòn.
Phi tỏi: Cho dầu và tỏi băm vào chảo, lửa vừa, đảo tới khi tỏi vàng nhạt. Vớt tỏi ra ngay để khỏi cháy đắng.
Xào rau: Bật lửa lớn nhất, đợi chảo thật nóng thì cho rau vào, đảo liên tục 1–2 phút. Không đậy vung.
Nêm: Cho nước mắm, đường và tỏi đập dập vào, đảo thêm 30 giây cho đều rồi tắt bếp.
Hoàn thành: Gắp ra đĩa, rắc tỏi phi vàng lên trên, ăn ngay khi còn nóng.
Mẹo: Rau bị ra nước và thâm thường là do lửa nhỏ hoặc rau còn ướt. Nhà đông người thì xào làm 2 lần.`,
  },
  "Đậu sốt cà chua": {
    source: "https://fptshop.com.vn/tin-tuc/dien-may/dau-hu-sot-ca-chua-182175",
    recipe: `Gia vị: 1 thìa canh rưỡi nước mắm, 1 thìa cà phê đường, 1/2 thìa cà phê muối, 2 củ hành khô, dầu ăn để rán.
Chuẩn bị đậu: Cắt mỗi bìa đậu thành miếng dày 2 cm. Đặt lên khăn giấy, thấm khô các mặt cho dầu khỏi bắn.
Rán đậu: Cho dầu ngập nửa miếng đậu, đun nóng. Thả đậu vào, để lửa vừa 8–10 phút, một mặt vàng mới lật. Vàng đều thì vớt ra cho ráo dầu.
Chuẩn bị cà chua: Khía chữ thập ở đáy quả, trần nước sôi 1 phút, bóc vỏ rồi băm nhỏ. Vội thì băm cả vỏ cũng được. Hành khô thái mỏng, hành lá thái nhỏ.
Nấu sốt: Đổ bớt dầu, giữ lại 1 thìa canh. Phi hành khô cho thơm, cho cà chua và 1/2 thìa cà phê muối vào, xào lửa vừa khoảng 5 phút, vừa xào vừa dầm cho nhuyễn.
Nêm sốt: Đổ nửa bát nước vào, thêm nước mắm và đường, đun sôi. Nếm thấy đậm hơn canh một chút là vừa, vì đậu nhạt.
Om đậu: Cho đậu vào, trở qua cho áo đều sốt, đậy vung, để lửa nhỏ khoảng 10 phút. Giữa chừng lật đậu một lần.
Hoàn thành: Sốt sánh lại, bám quanh miếng đậu thì rắc hành lá, chút tiêu rồi tắt bếp.`,
  },
  "Phở bò": {
    source: "https://vnexpress.net/doi-song-cooking-pho-bo-4298429.html",
    recipe: `Gia vị: 2 thìa cà phê muối, 2 thìa canh nước mắm, 1 thìa canh đường phèn, 1 củ gừng to, 3 củ hành khô, 2 hoa hồi, 1 thanh quế nhỏ, 1 quả thảo quả (hoặc 1 gói gia vị phở), hành lá, rau mùi, chanh, ớt.
Sơ chế thịt: Chọn nạm, gầu hoặc bắp bò. Rửa thịt với muối và gừng đập dập. Cho vào nồi nước sôi chần 3 phút, đổ nước đó đi, rửa sạch từng miếng để nước dùng trong.
Nướng gia vị: Nướng cả vỏ gừng, hành khô và hành tây trên bếp tới khi xém vàng, dậy mùi, rồi cạo lớp cháy đen. Rang hồi, quế, thảo quả trong chảo khô 1–2 phút, cho vào túi vải hoặc túi lọc.
Nấu nước dùng: Cho thịt vào nồi với 2,5–3 lít nước, thêm muối, đường phèn, gừng, hành khô và hành tây đã nướng. Khi sôi thì hớt sạch bọt, hạ lửa nhỏ cho nước chỉ sôi lăn tăn, mở vung.
Vớt thịt: Sau 45–60 phút, xiên đũa vào thịt thấy qua dễ là được. Vớt thịt ngâm ngay vào nước sôi để nguội 10 phút cho khỏi thâm, để ráo rồi thái mỏng ngang thớ.
Thả gói gia vị: Cho túi hồi quế vào nồi, đun thêm 20–30 phút rồi vớt bỏ, để lâu nước sẽ bị hắc. Cho nước mắm vào cuối, nếm mặn hơn canh một chút.
Chần bánh phở: Đun một nồi nước sôi riêng, nhúng bánh phở từng phần khoảng 10 giây, vẩy ráo, cho vào bát.
Hoàn thành: Xếp thịt, hành lá và rau mùi thái nhỏ lên bánh. Đun nước dùng sôi sùng sục rồi chan ngập. Ăn kèm chanh, ớt, quẩy.
Mẹo: Muốn nước ngọt hơn thì mua thêm 1 kg xương ống, chần sạch, ninh trước tối thiểu 4 giờ, rồi dùng nước đó luộc thịt.`,
  },
  "Ba chỉ rang cháy cạnh": {
    source: "https://vnexpress.net/doi-song-cooking-ba-chi-rang-chay-canh-4446759.html",
    recipe: `Gia vị: 2 thìa canh nước mắm, 1 thìa canh đường, 1 thìa canh nước hàng, 1/3 thìa cà phê hạt tiêu, 3 củ hành khô, 1 thìa canh dầu ăn.
Sơ chế: Rửa sạch thịt, để ráo, thái miếng dày khoảng nửa phân. Thái mỏng quá thịt sẽ khô cứng. Hành khô thái lát, hành lá cắt khúc 3 cm.
Rang ra mỡ: Cho 1 thìa canh dầu vào chảo nóng, cho thịt vào dàn đều, để lửa vừa. Cứ 1–2 phút đảo một lần, khoảng 8–10 phút tới khi thịt ra mỡ và các cạnh vàng xém.
Chắt mỡ: Nghiêng chảo, múc bớt mỡ ra bát, chỉ để lại khoảng 1 thìa canh. Mỡ này để dành xào rau rất ngon.
Nêm gia vị: Hạ lửa nhỏ, cho nước mắm, đường, nước hàng vào, đảo đều 3–4 phút cho gia vị bám quanh miếng thịt.
Cho hành: Cho hành khô vào đảo 1 phút cho thơm. Khi nước cạn, thịt bóng màu cánh gián thì cho hành lá và tiêu, đảo vài vòng rồi tắt bếp.
Mẹo: Cho đường và nước mắm sau khi đã xém cạnh. Cho sớm thì đường cháy, thịt bị đắng.`,
  },
  "Bánh cuốn": {
    source: "",
    recipe: `Gia vị: 3 thìa canh nước mắm, 3 thìa canh đường, 3 thìa canh giấm hoặc nước cốt chanh, 12 thìa canh nước ấm, 3 tép tỏi, 1 quả ớt, hành phi, rau mùi, húng.
Chuẩn bị bánh: Món này dùng bánh cuốn mua sẵn. Gỡ nhẹ từng lá bánh cho khỏi dính, thái đoạn 4–5 cm nếu bánh dài.
Hấp nóng: Đun sôi nồi hấp, xếp bánh vào đĩa, hấp 3–5 phút cho bánh mềm và nóng lại. Không có nồi hấp thì phủ khăn giấy ẩm, quay lò vi sóng khoảng 1 phút.
Thái chả: Chả lụa thái miếng mỏng vừa ăn. Thích chả nóng thì hấp cùng bánh.
Pha nước chấm: Khuấy đường với nước ấm cho tan hết, cho giấm rồi nước mắm vào, nếm lại cho chua ngọt dịu. Tỏi ớt băm nhỏ cho sau cùng thì sẽ nổi đẹp trên mặt.
Hoàn thành: Bày bánh ra đĩa, xếp chả bên cạnh, rắc nhiều hành phi. Ăn nóng với rau thơm, chấm ngập nước mắm.`,
  },
  "Bánh mì ốp la": {
    source: "https://www.dienmayxanh.com/vao-bep/cach-lam-banh-mi-trung-op-la-ngon-an-sang-kieu-moi-day-du-23491",
    recipe: `Gia vị: 2 thìa canh dầu ăn hoặc bơ, chút muối, hạt tiêu, xì dầu hoặc tương ớt.
Chuẩn bị: Dưa chuột rửa sạch, thái lát mỏng. Bánh mì cho vào lò hoặc nồi chiên không dầu 150°C khoảng 3 phút cho giòn vỏ.
Làm nóng chảo: Cho dầu vào chảo chống dính, đun lửa vừa tới khi dầu nóng, láng đều.
Đập trứng: Hạ lửa nhỏ. Đập trứng ra bát con trước rồi nhẹ nhàng trút vào chảo để lòng đỏ không vỡ. Rán mỗi lần 2 quả cho khỏi dính nhau.
Rán trứng: Đậy nắp khoảng 2 phút là lòng trắng đông, lòng đỏ còn mềm. Muốn chín kỹ thì rán 4–5 phút hoặc lật mặt lại 1 phút. Trẻ nhỏ và người già nên ăn trứng chín hẳn.
Hoàn thành: Rắc muối, tiêu, vài giọt xì dầu lên trứng. Ăn cùng bánh mì, dưa chuột và tương ớt, hoặc kẹp tất cả vào bánh.`,
  },
  "Bánh xèo": {
    source: "https://vnexpress.net/cach-lam-banh-xeo-mien-tay-4654925.html",
    recipe: `Gia vị: 1 thìa cà phê muối, 1 thìa cà phê bột nghệ (nếu gói bột chưa có), 2 củ hành khô, hành lá, dầu ăn. Nước chấm: nước mắm, đường, chanh, nước lọc theo tỷ lệ 1:1:1:4, tỏi ớt băm.
Pha bột: Đổ bột ra âu, cho nước theo lượng ghi trên gói, khuấy tan không còn vón. Bột phải loãng, nhấc muôi lên chảy thành dòng. Thêm hành lá thái nhỏ, để nghỉ 15–20 phút.
Chuẩn bị nhân: Thịt ba chỉ thái lát thật mỏng. Tôm bóc vỏ, bỏ chỉ đen ở lưng. Giá, xà lách, rau thơm rửa sạch, để ráo.
Xào nhân: Phi thơm hành khô, xào thịt 3 phút cho săn, cho tôm vào xào tới khi đỏ, nêm 1/2 thìa cà phê muối. Trút ra bát.
Đổ bánh: Chảo thật nóng, cho 1 thìa canh dầu láng đều. Khuấy lại bột, múc một muôi đổ vào giữa, nghiêng chảo xoay tròn cho bột tráng mỏng khắp mặt. Nghe tiếng xèo là đủ nóng.
Cho nhân: Rải thịt, tôm và một nắm giá lên một nửa bánh. Đậy nắp khoảng 1 phút cho mặt bánh chín trong.
Làm giòn: Mở nắp, để lửa vừa 2–3 phút tới khi mép bánh vàng, tự róc khỏi chảo. Rưới thêm ít dầu quanh mép nếu khô. Gập đôi lại rồi gắp ra.
Ăn bánh: Cắt miếng, cuốn với xà lách và rau thơm, chấm nước mắm chua ngọt. Ăn ngay lúc còn giòn.
Mẹo: Cái đầu tiên hay dính vì chảo chưa đủ nóng, bạn cứ làm tiếp cái sau. Trước mỗi lần đổ phải khuấy bột vì bột lắng xuống đáy.`,
  },
  "Bắp cải luộc": {
    source: "https://hoanghamobile.com/tin-tuc/rau-luoc/",
    recipe: `Gia vị: 1 thìa cà phê muối, 2 thìa canh nước mắm, vài lát ớt, chanh.
Sơ chế: Tách từng lá bắp cải, cắt bỏ phần cuống quá dày. Ngâm nước muối loãng 10 phút, rửa sạch rồi cắt hoặc xé miếng to bằng nửa bàn tay.
Luộc trứng: Cho trứng vào nước lạnh, đun sôi rồi luộc thêm 10 phút. Ngâm nước lạnh, bóc vỏ.
Đun nước: Đun sôi khoảng 2 lít nước với 1 thìa cà phê muối, để lửa lớn cho nước sôi mạnh.
Luộc rau: Cho phần cuống vào trước 1 phút, rồi cho phần lá, dìm ngập nước, mở vung. Khi nước sôi lại thì luộc thêm 3–5 phút, lật đều một lần.
Thử chín: Gắp một miếng cuống bấm thử, thấy mềm mà còn hơi giòn là vớt ngay ra rổ cho ráo.
Làm nước chấm: Dầm nát quả trứng trong bát nước mắm, thêm 1 thìa canh nước luộc và vài lát ớt.
Hoàn thành: Bày rau ra đĩa, chấm nước mắm trứng. Nước luộc nêm chút muối, vắt chanh làm canh.`,
  },
  "Bắp cải xào cà chua": {
    source: "https://hoanghamobile.com/tin-tuc/bap-cai-xao/",
    recipe: `Gia vị: 1 thìa cà phê muối, 1 thìa cà phê nước mắm, 3 tép tỏi, 2 thìa canh dầu ăn, hành lá nếu có.
Sơ chế: Bắp cải khoảng nửa cây to hoặc một cây nhỏ, bỏ lõi, thái sợi to 1 cm, để riêng phần cuống và phần lá. Rửa sạch, để thật ráo. Cà chua bổ múi cau, tỏi băm.
Xào cà chua: Phi thơm tỏi với dầu, cho cà chua vào, thêm một nhúm muối, xào lửa vừa 2–3 phút tới khi mềm và ra màu đỏ.
Xào cuống: Bật lửa lớn, cho phần cuống vào đảo 1–2 phút.
Xào lá: Cho phần lá vào, đảo liên tục 2–3 phút tới khi lá xẹp xuống và trong hơn. Không đậy vung, không cho thêm nước.
Nêm và hoàn thành: Cho muối, nước mắm vào cuối cùng, đảo đều 30 giây, rắc hành lá rồi tắt bếp.
Mẹo: Nêm muối sớm thì rau ra nhiều nước và bị nhũn.`,
  },
  "Bí đỏ xào tỏi": {
    source: "https://www.dienmayxanh.com/vao-bep/cach-lam-bi-do-xao-toi-bui-beo-thom-ngon-cuc-don-gian-cho-bua-24295",
    recipe: `Gia vị: 1/2 thìa cà phê muối, 1 thìa cà phê nước mắm, 1/2 thìa cà phê đường, 2 thìa canh dầu ăn, hành lá hoặc rau mùi.
Sơ chế: Bổ bí, nạo sạch ruột và hạt, gọt vỏ. Thái miếng dày khoảng nửa phân, to bằng 2 ngón tay. Tỏi băm nhỏ, chia đôi.
Phi tỏi: Cho dầu và nửa số tỏi vào chảo, lửa vừa, đảo tới khi tỏi vàng nhạt, thơm.
Xào bí: Cho bí và muối vào, đảo nhẹ tay 2–3 phút cho bí áo đều dầu.
Om cho chín: Đổ 4–5 thìa canh nước, đậy nắp, để lửa vừa nhỏ 7–10 phút. Cứ 3 phút mở ra đảo một lần, cạn thì thêm chút nước.
Thử chín: Xiên đũa qua miếng bí dễ dàng mà bí chưa vỡ là được.
Hoàn thành: Mở nắp, cho nước mắm, đường và số tỏi còn lại vào, đảo nhẹ 1 phút cho cạn nước. Rắc hành lá, tắt bếp.
Mẹo: Càng gần chín càng phải đảo nhẹ, đảo mạnh bí sẽ nát thành cháo.`,
  },
  "Bí xanh luộc": {
    source: "https://hoanghamobile.com/tin-tuc/rau-luoc/",
    recipe: `Gia vị: 1 thìa cà phê muối. Chấm: nước mắm dầm ớt, muối vừng hoặc kho quẹt.
Sơ chế: Gọt vỏ bí, bổ dọc làm tư, cắt bỏ ruột nếu nhiều hạt. Rửa sạch rồi thái miếng dày khoảng 1 cm, đều nhau để chín cùng lúc.
Đun nước: Đun sôi 1,5 lít nước với 1 thìa cà phê muối.
Luộc bí: Thả bí vào khi nước đang sôi, để lửa vừa lớn, mở vung, luộc 5–7 phút.
Thử chín: Miếng bí chuyển từ trắng đục sang trong, xiên đũa thấy mềm là vớt ngay. Để lâu bí sẽ nát và chua.
Hoàn thành: Để ráo, bày ra đĩa. Nước luộc bí ngọt mát, thêm chút muối và hành lá là thành canh.`,
  },
  "Bò kho": {
    source: "https://vnexpress.net/doi-song-cooking-bo-kho-sa-ot-4864301.html",
    recipe: `Gia vị: 3 thìa canh nước mắm, 2 thìa cà phê đường, 1 thìa cà phê muối, 1 gói gia vị bò kho (hoặc 1 thìa cà phê ngũ vị hương), 1 thìa canh dầu màu điều, 1 thìa cà phê hạt tiêu, 1 củ tỏi, 1 nhánh gừng, 2 quả ớt, 1 thìa canh rượu trắng.
Sơ chế thịt: Chọn nạm, bắp hoặc dẻ sườn có chút gân mỡ, thịt nạc quá sẽ khô. Bóp thịt với gừng đập dập và rượu, rửa sạch, cắt miếng vuông 4 cm.
Chuẩn bị sả: 1 cây sả băm nhỏ để ướp, 2 cây đập dập cắt khúc để nấu. Tỏi băm nhỏ, chia đôi. Cà rốt gọt vỏ, cắt khúc 3 cm.
Ướp thịt: Trộn thịt với sả băm, nửa số tỏi, nước mắm, đường, muối, gia vị bò kho, dầu điều và tiêu. Để ít nhất 1 giờ, để tủ lạnh qua đêm càng ngấm.
Xào săn: Phi thơm tỏi và sả còn lại với 1 thìa canh dầu. Cho thịt vào, để lửa lớn, đảo 5–7 phút tới khi mặt ngoài săn lại.
Hầm thịt: Đổ nước nóng ngập thịt khoảng 3 cm. Sôi thì hớt bọt, hạ lửa nhỏ, đậy hé vung, hầm 1 giờ tới 1 giờ rưỡi. Cạn thì thêm nước sôi. Dùng nồi áp suất thì khoảng 25–30 phút.
Cho cà rốt: Khi xiên đũa thấy thịt gần mềm thì cho cà rốt vào, nấu thêm 15–20 phút.
Hoàn thành: Nếm lại cho đậm vì ăn với bánh mì. Muốn nước sánh thì khuấy 1 thìa canh bột năng với ít nước lạnh, đổ từ từ vào nồi đang sôi. Múc ra bát, rắc rau mùi, ăn với bánh mì nóng.`,
  },
  "Bò lúc lắc": {
    source: "https://vnexpress.net/thit-bo-luc-lac-4311407.html",
    recipe: `Gia vị: 1 thìa canh dầu hào, 1 thìa canh xì dầu, 1 thìa cà phê đường, 1/2 thìa cà phê hạt tiêu, 4 tép tỏi, 3 thìa canh dầu ăn. Chấm: muối tiêu chanh.
Sơ chế thịt: Chọn thăn bò mềm. Lọc bỏ gân trắng, thấm khô, cắt hạt lựu to 2–3 cm. Thái đều nhau thì mới chín đều.
Ướp thịt: Trộn thịt với dầu hào, xì dầu, đường, tiêu, nửa số tỏi băm. Cuối cùng thêm 1 thìa canh dầu ăn để giữ nước cho thịt. Để 15–20 phút.
Chuẩn bị rau: Ớt chuông bỏ hạt, hành tây bóc vỏ, đều cắt miếng vuông 3 cm.
Xào rau: Chảo nóng với 1 thìa canh dầu, cho hành tây và ớt chuông vào, lửa lớn, đảo 1–2 phút. Rau còn giòn thì trút ra đĩa.
Xào thịt: Lau khô chảo, đun thật nóng tới khi hơi bốc khói, cho dầu và tỏi còn lại. Cho nửa số thịt vào, để yên 30 giây cho xém mặt rồi lắc hoặc đảo nhanh thêm 1–2 phút. Trút ra, làm tiếp nửa còn lại.
Hoàn thành: Cho cả thịt và rau vào chảo, đảo nhanh 30 giây, nếm lại rồi tắt bếp. Ăn nóng với cơm, chấm muối tiêu chanh.
Mẹo: Đừng cho hết thịt vào một lần. Chảo sẽ nguội, thịt ra nước rồi bị dai.`,
  },
  "Bò xào cần tỏi": {
    source: "https://fptshop.com.vn/tin-tuc/dien-may/bo-xao-can-toi-161084",
    recipe: `Gia vị: 1 thìa canh dầu hào, 1 thìa cà phê bột năng, 1/3 thìa cà phê hạt tiêu, 1 thìa canh nước mắm, 1/2 thìa cà phê đường, 3 thìa canh dầu ăn.
Thái thịt: Tìm chiều thớ thịt rồi thái ngang thớ, lát mỏng 2–3 mm. Để thịt trong ngăn đá 20 phút trước thì dễ thái mỏng hơn.
Ướp thịt: Trộn thịt với dầu hào, bột năng, tiêu, một ít tỏi băm và 1 thìa canh dầu ăn. Để 15 phút. Chưa cho nước mắm lúc này vì mặn sớm làm thịt dai.
Chuẩn bị rau: Cần nhặt bỏ lá già, rửa sạch, cắt khúc 4–5 cm, cọng to chẻ đôi. Tỏi còn lại băm nhỏ. Có tỏi tây, cà chua thì thái thêm.
Xào thịt: Chảo thật nóng, cho 1 thìa canh dầu và nửa số tỏi. Cho thịt vào dàn đều, lửa lớn nhất, đảo nhanh khoảng 1 phút. Thịt còn hơi hồng thì trút ra bát.
Xào cần: Cho thêm dầu, phi nốt tỏi, cho cần vào đảo 1 phút với nước mắm và đường.
Hoàn thành: Trút thịt cùng nước thịt vào, đảo thêm 30 giây cho thịt vừa chín rồi tắt bếp. Rắc tiêu, ăn nóng.`,
  },
  "Bò xào hành tây": {
    source: "https://www.dienmayxanh.com/vao-bep/3-cach-lam-thit-bo-xao-hanh-tay-la-lot-va-ca-chua-don-gian-04090",
    recipe: `Gia vị: 1 thìa canh dầu hào, 1 thìa cà phê bột năng, 1/3 thìa cà phê hạt tiêu, 1 thìa canh nước mắm hoặc xì dầu, 1/2 thìa cà phê đường, 4 tép tỏi, 3 thìa canh dầu ăn, hành lá.
Thái thịt: Thái thịt ngang thớ, lát mỏng 2–3 mm. Thịt để ngăn đá 20 phút sẽ dễ thái hơn.
Ướp thịt: Trộn thịt với dầu hào, bột năng, tiêu, nửa số tỏi băm và 1 thìa canh dầu ăn, để 15 phút.
Chuẩn bị hành tây: Bóc vỏ, bổ đôi, thái múi cau dày khoảng 1 cm rồi tách rời từng lớp. Hành lá cắt khúc.
Xào thịt: Chảo thật nóng, cho 1 thìa canh dầu, cho thịt vào dàn đều. Lửa lớn, đảo khoảng 1 phút tới khi thịt còn hơi hồng thì trút ra bát.
Xào hành tây: Thêm dầu, phi thơm tỏi còn lại, cho hành tây vào đảo 2 phút. Hành vừa trong mà cắn còn giòn là được.
Hoàn thành: Trút thịt lại, cho nước mắm và đường, đảo nhanh 30 giây, thêm hành lá, tắt bếp. Rắc tiêu, ăn nóng.`,
  },
  "Bông cải xào thịt bò": {
    source: "https://www.dienmayxanh.com/vao-bep/cach-lam-thit-bo-xao-sup-lo-xanh-bong-cai-xanh-thom-ngon-kho-15132",
    recipe: `Gia vị: 1 thìa canh dầu hào, 1 thìa cà phê bột năng, 1/3 thìa cà phê hạt tiêu, 1 thìa canh nước mắm, 1 thìa cà phê muối để chần, 3 thìa canh dầu ăn.
Sơ chế bông cải: Cắt thành nhánh nhỏ bằng 2 ngón tay, cuống to gọt vỏ thái lát. Ngâm nước muối loãng 10 phút cho sạch sâu, rửa lại.
Ướp thịt: Thịt thái mỏng ngang thớ, trộn dầu hào, bột năng, tiêu, một ít tỏi băm và 1 thìa canh dầu ăn, để 15 phút.
Chần rau: Đun sôi nồi nước với 1 thìa cà phê muối, cho bông cải vào 1–2 phút. Rau chuyển xanh đậm thì vớt ngay, ngâm nước lạnh rồi để thật ráo.
Xào thịt: Chảo thật nóng, phi tỏi với 1 thìa canh dầu, cho thịt vào đảo lửa lớn khoảng 1 phút, còn hơi hồng thì trút ra.
Xào rau: Cho thêm dầu và nốt tỏi, cho bông cải vào xào 2 phút, thêm nước mắm và 2 thìa canh nước.
Hoàn thành: Cho thịt vào đảo 30 giây cho vừa chín, nếm lại, rắc tiêu rồi tắt bếp.`,
  },
  "Bún bò Huế": {
    source: "https://vnexpress.net/nau-bun-bo-hue-tu-tuong-ca-chua-va-nuoc-dua-4298438.html",
    recipe: `Gia vị: 1 thìa canh mắm ruốc Huế, 2 thìa cà phê muối, 1 thìa canh rưỡi đường phèn, 2 thìa canh nước mắm, 1 nhánh gừng, 3 củ hành khô, 4 tép tỏi, 1–2 thìa canh ớt bột, 3 thìa canh dầu màu điều, chanh, hành lá, rau sống.
Sơ chế thịt: Giò heo chặt khoanh 3 cm, cạo sạch. Cho giò và thịt bò vào nước sôi với gừng đập dập, chần 3–5 phút, đổ nước đi rồi rửa sạch.
Hoà mắm ruốc: Khuấy mắm ruốc với 1 bát nước, đun sôi rồi tắt bếp, để lắng 15 phút. Chỉ dùng phần nước trong, bỏ cặn.
Hầm nước dùng: Cho thịt bò, giò, 4 cây sả đập dập buộc bó, muối và đường phèn vào nồi với 3 lít nước. Sôi thì hớt bọt, hạ lửa nhỏ, mở vung.
Vớt thịt: Giò mềm vừa sau khoảng 40–50 phút thì vớt ra, để lâu bị nát. Bò cần khoảng 60 phút, vớt ra ngâm nước nguội 10 phút rồi thái mỏng.
Làm sa tế: Băm nhỏ hành khô, tỏi và cây sả còn lại. Đun dầu điều lửa nhỏ, cho vào phi vàng, tắt bếp rồi mới cho ớt bột để khỏi cháy.
Nêm nước: Đổ nước mắm ruốc trong và nửa chỗ sa tế vào nồi, thêm nước mắm, đun sôi nhẹ 10 phút. Nếm đậm hơn canh một chút.
Hoàn thành: Trần bún qua nước sôi, cho vào tô, xếp bò, giò, hành lá. Chan nước dùng thật nóng. Ăn với rau sống, chanh và sa tế còn lại.`,
  },
  "Bún chả": {
    source: "https://vnexpress.net/bun-cha-ha-noi-huong-vi-xua-4594150.html",
    recipe: `Gia vị ướp: 3 thìa canh nước mắm, 2 thìa canh đường, 1 thìa canh dầu hào, 1 thìa canh nước hàng, 1 thìa cà phê hạt tiêu, 5 củ hành khô, 4 tép tỏi, 2 thìa canh dầu ăn. Nước chấm: nước mắm, đường, giấm, tỏi, ớt.
Thái thịt: Ba chỉ thái lát mỏng 3 mm, dài cỡ ngón tay. Thịt băm để riêng một bát.
Ướp thịt: Hành khô và tỏi băm nhỏ. Trộn tất cả gia vị ướp trong một bát, chia cho hai loại thịt, bóp đều. Để ít nhất 1 giờ trong tủ lạnh.
Làm dưa góp: Đu đủ gọt vỏ, thái lát mỏng, bóp với 1 thìa cà phê muối 10 phút, rửa lại, vắt ráo. Trộn với 1 thìa canh giấm và 1 thìa canh đường.
Nặn chả: Thịt băm nặn viên tròn bằng quả trứng cút to rồi ấn dẹt. Nặn dẹt thì nướng mau chín, không bị sống giữa.
Nướng thịt: Nướng than thì trở liên tục khoảng 10–15 phút. Dùng nồi chiên không dầu hoặc lò thì để 180–200°C trong 15–18 phút, giữa chừng lật một lần. Bẻ đôi viên chả, bên trong hết hồng là chín.
Pha nước chấm: Khuấy 4 thìa canh đường với 20 thìa canh nước ấm (khoảng 300 ml) cho tan, thêm 4 thìa canh giấm và 4 thìa canh nước mắm. Cho tỏi ớt băm sau cùng, hâm hơi ấm.
Hoàn thành: Cho thịt nướng nóng và đu đủ vào bát nước chấm. Ăn với bún, xà lách và rau thơm.`,
  },
  "Bún riêu cua": {
    source: "https://vnexpress.net/bun-rieu-cua-nam-bo-4661244.html",
    recipe: `Gia vị: 1 thìa cà phê muối, 2 thìa canh nước mắm, 1 thìa canh mắm tôm, 3 củ hành khô, 3–4 thìa canh giấm bỗng (hoặc 2 thìa canh nước cốt me), dầu ăn, hành lá, tía tô, rau sống.
Lọc cua: Cho cua xay vào 2 lít nước với 1 thìa cà phê muối, bóp kỹ cho thịt cua tan ra. Để lắng 5 phút rồi rót qua rây, bỏ bã. Lọc hai lần cho hết sạn.
Nấu riêu: Đun nồi nước cua lửa vừa, khuấy nhẹ một chiều sát đáy cho khỏi bén. Khi thấy gạch cua bắt đầu nổi thì ngừng khuấy ngay và hạ lửa nhỏ. Khoảng 5 phút riêu đóng thành tảng, vớt riêng ra bát.
Rán đậu: Đậu cắt miếng vuông 3 cm, thấm khô, rán vàng các mặt rồi vớt ra.
Xào cà chua: Cà chua bổ múi cau. Phi thơm hành khô với 2 thìa canh dầu, cho cà chua và chút nước mắm vào xào 3 phút cho ra màu đỏ.
Nấu nước dùng: Trút cà chua và đậu vào nồi nước cua. Thêm nước mắm, mắm tôm và giấm bỗng, đun sôi nhẹ 5 phút. Nếm có vị chua dịu, đậm vừa là được.
Hoàn thành: Trần bún qua nước sôi, cho vào bát, xếp riêu cua, đậu, hành lá, tía tô rồi chan nước nóng. Ăn với rau sống và chút mắm tôm chanh ớt.
Mẹo: Nước cua dễ trào khi sôi. Lúc riêu nổi bạn phải đứng canh bếp, không đậy vung.`,
  },
  "Bún thịt nướng": {
    source: "https://vnexpress.net/cach-lam-bun-thit-nuong-tai-nha-4298460.html",
    recipe: `Gia vị ướp: 2 thìa canh dầu hào, 1 thìa canh nước mắm, 1 thìa canh mật ong, 1 thìa canh đường, 1 thìa canh dầu ăn, 1/2 thìa cà phê hạt tiêu, 2 cây sả, 4 tép tỏi, 3 củ hành khô. Ăn kèm: lạc rang, hành lá, nước mắm chua ngọt.
Thái thịt: Thịt nạc vai thái ngang thớ, lát mỏng 3 mm.
Ướp thịt: Sả, tỏi, hành khô băm thật nhỏ hoặc xay với ít nước rồi vắt lấy nước cốt để khi nướng không bị cháy. Trộn với các gia vị ướp, cho thịt vào bóp đều. Để ít nhất 1 giờ, qua đêm càng ngon.
Chuẩn bị rau: Dưa chuột thái sợi, xà lách và rau thơm rửa sạch, để ráo. Lạc rang giã dập.
Làm mỡ hành: Hành lá thái nhỏ cho vào bát với một nhúm muối. Đun nóng 3 thìa canh dầu rồi rưới lên, khuấy đều.
Nướng thịt: Xiên que hoặc xếp vỉ. Nướng than lửa nhỏ thì trở luôn tay, hoặc nồi chiên không dầu 180°C trong 12–15 phút, lật một lần. Thịt vàng xém cạnh, bên trong hết hồng là chín.
Pha nước mắm: Khuấy 3 thìa canh đường với 12 thìa canh nước ấm, thêm 3 thìa canh nước cốt chanh, 3 thìa canh nước mắm, tỏi ớt băm.
Hoàn thành: Xếp rau, dưa chuột rồi bún vào tô, thịt nướng lên trên, rưới mỡ hành, rắc lạc. Chan nước mắm, trộn đều rồi ăn.`,
  },
  "Cá chép om dưa": {
    source: "https://vnexpress.net/ca-chep-om-dua-4311361.html",
    recipe: `Gia vị: 2 thìa canh nước mắm, 1 thìa cà phê đường, 1/2 thìa cà phê muối, 1/2 thìa cà phê hạt tiêu, 5 tép tỏi, 2 quả ớt, hành lá, dầu ăn.
Sơ chế cá: Đánh vảy, mổ bụng, bỏ mang, cạo sạch màng đen, xát muối rồi rửa sạch nhớt. Khía 3–4 đường chéo mỗi bên. Ướp muối và tiêu 10 phút, thấm khô.
Chuẩn bị dưa: Nếm thử dưa, chua mặn quá thì rửa qua 1–2 lần nước, vắt ráo. Cà chua bổ múi cau. Thì là và hành lá cắt khúc 4 cm, tỏi băm.
Rán cá: Đun nóng dầu, cho cá vào rán lửa vừa mỗi mặt 4–5 phút cho vàng. Rán trước giúp cá săn, không nát khi om và bớt tanh.
Xào dưa: Ở nồi khác, phi thơm tỏi, cho dưa vào xào 3–4 phút cho săn. Thêm cà chua, nước mắm, đường, xào thêm 2 phút.
Om dưa: Đổ khoảng 500–600 ml nước, đun sôi, hạ lửa vừa, om 10–15 phút cho dưa mềm.
Om cá: Đặt cá lên trên dưa, múc nước dưa rưới lên cá. Đậy vung, lửa nhỏ, om 15–20 phút. Giữa chừng nhẹ tay lật cá một lần.
Hoàn thành: Nếm lại. Nhạt chua thì thêm ít nước dưa, chua quá thì thêm đường. Cho thì là, hành lá, ớt vào, đun thêm 1 phút rồi tắt bếp. Ăn nóng.`,
  },
  "Cá diêu hồng hấp": {
    source: "https://vnexpress.net/ca-tam-hap-gung-hanh-va-xot-xi-dau-4311333.html",
    recipe: `Gia vị: 1/2 thìa cà phê muối, 1/2 thìa cà phê hạt tiêu, 3 thìa canh xì dầu, 1 thìa canh đường, 2 thìa canh dầu ăn, 1 thìa canh rượu trắng, rau mùi, ớt.
Sơ chế cá: Đánh vảy, bỏ ruột, bỏ mang, cạo màng đen. Rửa cá với rượu và muối cho hết tanh, để ráo. Khía 3 đường chéo mỗi bên thân.
Chuẩn bị gừng hành: Gừng cạo vỏ, một nửa thái lát, một nửa thái sợi mảnh. Hành lá lấy phần cọng cắt khúc, phần còn lại thái sợi, ngâm nước lạnh cho cong.
Ướp cá: Xát muối và tiêu khắp mình cá. Nhét gừng lát và vài cọng hành vào bụng và các vết khía, để 10 phút.
Hấp cá: Lót hành và gừng dưới đĩa, đặt cá lên. Nước trong nồi hấp sôi mạnh rồi mới cho đĩa cá vào, đậy kín, lửa lớn 15 phút với cá khoảng 800 g, cá to hơn thì thêm 5 phút.
Thử chín: Dùng đũa xiên chỗ dày nhất, thịt cá trắng và tách khỏi xương dễ dàng là chín. Chắt bỏ bớt nước đọng trong đĩa vì nước này tanh.
Làm sốt: Đun xì dầu, đường và 3 thìa canh nước tới khi sôi, rưới lên cá.
Hoàn thành: Rải gừng sợi, hành sợi, rau mùi, ớt lên cá. Đun 2 thìa canh dầu thật nóng rồi rưới lên hành nghe tiếng xèo. Ăn ngay với cơm hoặc cuốn bánh tráng.`,
  },
  "Cá hồi áp chảo": {
    source: "https://vtcnews.vn/cach-lam-mon-ca-hoi-ap-chao-thom-ngon-tai-nha-ar928876.html",
    recipe: `Gia vị: 2/3 thìa cà phê muối, 1/2 thìa cà phê hạt tiêu, 1 thìa canh dầu ăn, 1 thìa canh bơ, 3 tép tỏi.
Chuẩn bị cá: Lấy cá ra khỏi tủ lạnh trước 10–15 phút cho bớt lạnh. Cắt thành 4 miếng đều nhau, rút hết xương dăm nếu có.
Thấm khô và ướp: Dùng khăn giấy thấm thật khô cả hai mặt, nhất là mặt da. Rắc đều muối và tiêu, để 10 phút, thấm lại lần nữa.
Làm nóng chảo: Cho dầu vào chảo chống dính, lửa vừa lớn, đợi dầu nóng lăn tăn.
Áp mặt da: Đặt mặt da xuống trước, dùng xẻng ấn nhẹ 10 giây cho da khỏi cong. Hạ lửa vừa, để yên 4 phút. Màu thịt sẽ đổi từ dưới lên khoảng 2/3 miếng cá.
Lật cá: Lật nhẹ tay, cho bơ và tỏi đập dập vào, vừa rán 2–3 phút vừa múc bơ rưới lên cá.
Thử chín: Dùng nĩa tách chỗ dày nhất, thịt tách thành từng lớp, màu hồng nhạt đục là chín. Cho trẻ nhỏ hoặc bà bầu ăn thì rán tới khi chín hẳn.
Hoàn thành: Để cá nghỉ 2 phút, vắt chanh lên. Ăn với rau luộc hoặc salad.`,
  },
  "Cá kho tộ": {
    source: "https://vnexpress.net/ca-bong-kho-to-kieu-mien-tay-4433477.html",
    recipe: `Gia vị: 3 thìa canh nước mắm, 1 thìa canh rưỡi đường, 1 thìa canh nước hàng, 1 thìa cà phê hạt tiêu, 1/2 thìa cà phê muối, 4 củ hành khô, 4 tép tỏi, 2 quả ớt, 1 bát nước dừa (hoặc nước lọc).
Sơ chế cá: Cá lóc xát muối cho sạch nhớt, bỏ ruột, cạo màng đen, rửa nước vo gạo hoặc nước chanh loãng. Cắt khúc dày 2–3 cm, để thật ráo.
Ướp cá: Băm hành tỏi. Ướp cá với nước mắm, đường, nước hàng, muối, nửa số tiêu, nửa số hành tỏi trong 30 phút. Lật cá một lần cho ngấm đều.
Rang ba chỉ: Thịt thái miếng nhỏ, cho vào nồi đất hoặc nồi đáy dày, rang lửa nhỏ tới khi ra mỡ và hơi vàng. Cho nốt hành tỏi vào phi thơm.
Xếp cá: Xếp cá thành một lớp lên trên thịt, đổ cả nước ướp vào. Để lửa vừa 3 phút cho cá săn, trở nhẹ một lần.
Kho cá: Đổ nước dừa xâm xấp mặt cá. Sôi thì hạ lửa thật nhỏ, đậy hé vung, kho 40–60 phút. Thỉnh thoảng nghiêng nồi múc nước rưới lên cá, không dùng đũa đảo vì cá sẽ nát.
Hoàn thành: Nước cạn còn sền sệt, cá săn chắc màu nâu thì cho ớt, rắc nhiều tiêu, đun thêm 2 phút rồi tắt bếp. Ăn với cơm nóng và rau luộc.
Mẹo: Dùng nồi đất thì bắt đầu bằng lửa nhỏ rồi tăng dần, lửa to ngay nồi dễ nứt.`,
  },
  "Cá nục kho cà chua": {
    source: "https://www.dienmayxanh.com/vao-bep/cach-lam-ca-nuc-kho-ca-chua-thom-ngon-mon-man-hoan-hao-voi-07702",
    recipe: `Gia vị: 2 thìa canh rưỡi nước mắm, 1 thìa canh đường, 1/2 thìa cà phê muối, 1/2 thìa cà phê hạt tiêu, 3 củ hành khô, 4 tép tỏi, 1–2 quả ớt, hành lá, dầu ăn.
Sơ chế cá: Bỏ mang, bỏ ruột, cạo sạch máu ở sống lưng. Rửa nước muối loãng, để ráo. Cá to cắt đôi, cá nhỏ để nguyên, khía nhẹ hai bên.
Ướp cá: Ướp với nước mắm, đường, muối, tiêu, nửa số hành tỏi băm trong 20–30 phút.
Rán sơ: Vớt cá ra khỏi nước ướp (giữ nước lại), thấm khô, rán mỗi mặt 2–3 phút cho săn và hơi vàng.
Nấu sốt cà chua: Cà chua băm nhỏ. Phi thơm hành tỏi còn lại, cho cà chua và một nhúm muối vào xào 5 phút cho nhuyễn.
Kho cá: Xếp cá vào nồi sốt, đổ nước ướp cá và thêm nước cho xâm xấp. Sôi thì hạ lửa nhỏ, đậy hé vung, kho 30–40 phút. Giữa chừng trở cá nhẹ tay một lần.
Hoàn thành: Nước sốt sệt lại, bám vào cá thì nếm lại, cho ớt và hành lá, đun thêm 1 phút. Ăn với cơm nóng.`,
  },
  "Cá rán": {
    source: "https://vnexpress.net/bi-quyet-ran-ca-khong-dinh-chao-5131395.html",
    recipe: `Gia vị: 1 thìa cà phê muối, 1 nhánh gừng, dầu ăn. Chấm: 2 thìa canh nước mắm, 1 thìa canh đường, 1 thìa canh nước cốt chanh, tỏi ớt.
Sơ chế cá: Đánh sạch vảy, mổ bỏ ruột và mang, cạo màng đen trong bụng. Xát muối và nửa quả chanh, rửa sạch. Khía 3–4 đường chéo mỗi bên để cá mau chín và ngấm.
Thấm khô: Xát muối đều khắp cá, để 10 phút. Dùng khăn giấy thấm thật khô cả ngoài lẫn trong bụng. Cá ướt là lý do chính làm dính chảo và bắn dầu.
Làm nóng dầu: Đun chảo khô cho nóng rồi mới đổ dầu, dày khoảng nửa phân. Thả lát gừng vào, thấy sủi mạnh quanh gừng là dầu đủ nóng.
Rán mặt đầu: Nhẹ tay đặt cá vào từ phía mình ra ngoài. Để lửa vừa, để yên 7–8 phút, không động vào. Lắc chảo thấy cá trượt được là đã róc.
Lật cá: Dùng xẻng và đũa lật cả con, rán mặt kia 6–7 phút cho vàng giòn. Cá dày thì thêm 2–3 phút lửa nhỏ.
Hoàn thành: Xiên chỗ dày nhất, thịt trắng, không còn nước hồng là chín. Vớt ra giấy thấm dầu. Pha nước mắm chanh tỏi ớt để chấm.`,
  },
  "Cà ri gà": {
    source: "https://vnexpress.net/ca-ri-ga-mien-tay-dam-vi-4373782.html",
    recipe: `Gia vị: 2 thìa canh bột cà ri, 1 thìa canh nước mắm, 1 thìa cà phê muối, 2 thìa cà phê đường, 1/2 thìa cà phê hạt tiêu, 5 tép tỏi, 3 củ hành khô, 3 thìa canh dầu ăn.
Sơ chế gà: Xát gà với muối và gừng hoặc chanh, rửa sạch, chặt miếng vừa ăn, để ráo.
Ướp gà: Trộn gà với bột cà ri, nước mắm, muối, đường, tiêu, nửa số tỏi hành băm. Để 30 phút.
Chuẩn bị củ: Khoai lang và cà rốt gọt vỏ, cắt khúc 3 cm. Rán khoai với ít dầu cho hơi vàng các mặt, khi nấu sẽ không bị nát. Sả đập dập, cắt khúc.
Xào gà: Phi thơm tỏi, hành, sả. Cho gà vào xào lửa lớn 5–7 phút tới khi thịt săn lại và ra màu vàng.
Nấu gà: Đổ nước xâm xấp mặt gà, đun sôi, hớt bọt, hạ lửa vừa nhỏ, đậy vung 15 phút.
Cho củ: Cho cà rốt vào nấu 5 phút, rồi cho khoai lang vào nấu thêm 10 phút.
Cho nước cốt dừa: Đổ nước cốt dừa, khuấy nhẹ, để lửa nhỏ sôi lăn tăn 5–10 phút. Sôi mạnh thì nước cốt dừa sẽ bị tách dầu.
Hoàn thành: Xiên miếng gà dày nhất không còn nước hồng, khoai mềm là được. Nếm lại cho vừa. Ăn với bánh mì, bún hoặc cơm.`,
  },
  "Cà tím om đậu": {
    source: "https://vnexpress.net/ca-bung-mon-dan-da-ngay-nong-4616621.html",
    recipe: `Gia vị: 1 thìa canh rưỡi nước mắm, 1/2 thìa cà phê bột nghệ, 1 thìa cà phê đường, 1/2 thìa cà phê muối, 1/3 thìa cà phê hạt tiêu, 4 tép tỏi, 2 củ hành khô, 1 thìa canh mẻ hoặc mắm tôm (nếu thích), hành lá, dầu ăn.
Ngâm cà: Cà tím bỏ cuống, cắt khúc 4 cm rồi bổ tư. Thả ngay vào chậu nước có 1 thìa cà phê muối và 1 thìa canh giấm, ngâm 15 phút cho khỏi thâm. Rửa lại, vắt nhẹ cho ráo.
Ướp thịt: Ba chỉ thái miếng mỏng, ướp nửa thìa canh nước mắm, nghệ, tiêu, nửa số hành tỏi băm trong 15 phút.
Rán đậu: Đậu cắt miếng vuông 3 cm, thấm khô, rán vàng các mặt rồi vớt ra.
Xào thịt: Phi thơm hành tỏi còn lại, cho thịt vào xào 5 phút cho săn và ra bớt mỡ.
Om cà: Cho cà vào đảo 2–3 phút cho áo đều mỡ. Thêm nước mắm, đường, muối, mẻ và 1 bát nước. Đậy vung, lửa nhỏ, om 10–15 phút tới khi cà mềm.
Cho đậu: Cho đậu vào, trộn nhẹ, om thêm 5 phút cho ngấm. Nước còn sền sệt là vừa.
Hoàn thành: Tía tô và hành lá thái nhỏ, cho vào đảo đều rồi tắt bếp. Ăn nóng với cơm hoặc bún.`,
  },
  "Cải ngọt xào tỏi": {
    source: "https://www.dienmayxanh.com/vao-bep/cach-lam-cai-ngot-xao-toi-thom-ngon-dan-da-cho-bua-com-gia-08889",
    recipe: `Gia vị: 1/2 thìa cà phê muối, 1 thìa cà phê nước mắm hoặc dầu hào, 2 thìa canh dầu ăn.
Sơ chế: Cắt gốc, nhặt lá vàng. Ngâm nước muối loãng 5 phút, rửa từng cọng cho sạch đất ở kẽ. Cắt khúc 5 cm, để riêng cọng và lá, vẩy thật ráo.
Phi tỏi: Tỏi đập dập, băm nhỏ. Cho dầu và 2/3 số tỏi vào chảo, lửa vừa, phi tới khi vàng nhạt.
Xào cọng: Bật lửa lớn nhất, cho phần cọng vào đảo 1 phút.
Xào lá: Cho phần lá vào, đảo liên tục 1–2 phút tới khi lá vừa xẹp và xanh đậm.
Hoàn thành: Cho muối, nước mắm và chỗ tỏi còn lại, đảo đều 20 giây rồi tắt bếp, trút ngay ra đĩa. Để trong chảo nóng rau sẽ bị vàng.`,
  },
  "Cải thìa xào nấm": {
    source: "https://fptshop.com.vn/tin-tuc/dien-may/cach-che-bien-mon-cai-thia-xao-nam-dong-co-184952",
    recipe: `Gia vị: 1 thìa canh dầu hào, 1 thìa canh xì dầu, 1 thìa cà phê đường, 2 thìa cà phê bột năng, 4 tép tỏi, 1 thìa cà phê muối để chần, 2 thìa canh dầu ăn.
Sơ chế nấm: Nấm tươi cắt chân, rửa nhanh, bổ đôi. Nấm khô thì chỉ cần khoảng 30 g, ngâm nước ấm 30 phút cho nở rồi vắt ráo.
Sơ chế cải: Cải thìa bổ dọc làm đôi hoặc làm tư, rửa kỹ phần gốc vì hay dính đất.
Chần cải: Đun sôi nồi nước với 1 thìa cà phê muối và vài giọt dầu. Cho cải vào 1 phút, vớt ra ngâm nước lạnh, để ráo.
Pha sốt: Khuấy dầu hào, xì dầu, đường, bột năng với nửa bát nước (khoảng 120 ml) cho tan.
Xào nấm: Phi thơm tỏi băm với dầu, cho nấm vào xào lửa vừa lớn 3–4 phút cho mềm và thơm.
Hoàn thành: Khuấy lại bát sốt rồi đổ vào chảo, đun tới khi sánh trong. Cho cải vào đảo nhanh 1 phút cho áo đều sốt, tắt bếp. Có thể xếp cải ra đĩa rồi rưới nấm lên trên cho đẹp.`,
  },
  "Canh bầu nấu tôm": {
    source: "https://vnexpress.net/doi-song-cooking-canh-bau-nau-tom-dong-4737290.html",
    recipe: `Gia vị: 1 thìa cà phê muối, 1 thìa canh nước mắm, 1/4 thìa cà phê hạt tiêu, 2 củ hành khô, 1 thìa canh dầu ăn.
Sơ chế tôm: Bóc vỏ, bỏ đầu, rút chỉ đen ở lưng, rửa sạch. Đập dập bằng bản dao rồi băm sơ. Ướp với một nhúm muối, tiêu và nửa số hành băm trong 10 phút.
Sơ chế bầu: Gọt vỏ, bổ đôi, bỏ ruột nếu có hạt già. Thái sợi hoặc lát mỏng khoảng 3 mm.
Xào tôm: Phi thơm hành khô với dầu trong nồi, cho tôm vào đảo 1–2 phút tới khi chuyển màu đỏ.
Nấu nước: Đổ 1,2 lít nước vào, đun sôi, hớt bọt cho canh trong. Đun nhỏ lửa 5 phút cho tôm ra vị ngọt.
Cho bầu: Cho bầu vào, đun lửa lớn 3–5 phút. Bầu chuyển trong, cắn mềm là được. Nấu lâu bầu nát và nước bị chua.
Hoàn thành: Nêm muối, nước mắm, nếm lại. Rắc hành lá thái nhỏ, tắt bếp.`,
  },
  "Canh bí đao nấu sườn": {
    source: "https://vnexpress.net/bi-quyet-ham-suon-4713774.html",
    recipe: `Gia vị: 1 thìa cà phê muối, 1 thìa canh nước mắm, 1/4 thìa cà phê hạt tiêu, 2 củ hành khô.
Chần sườn: Sườn chặt miếng 3–4 cm. Cho vào nồi nước lạnh, đun sôi 2–3 phút cho ra bọt bẩn, đổ nước đi rồi rửa sạch từng miếng.
Hầm sườn: Cho sườn và hành khô nướng hoặc đập dập vào nồi với 1,5 lít nước, thêm 1/2 thìa cà phê muối. Sôi thì hớt bọt, hạ lửa nhỏ, để hé vung 30–40 phút.
Sơ chế bí: Trong lúc hầm, gọt vỏ bí, bỏ ruột, thái miếng dày khoảng 1 cm.
Kiểm tra sườn: Xiên đũa thấy thịt mềm, sắp róc xương là được. Còn cứng thì hầm thêm 10 phút.
Cho bí: Tăng lửa vừa, cho bí vào nấu 5–7 phút tới khi miếng bí trong lại.
Hoàn thành: Nêm nước mắm và muối còn lại, nếm vừa ăn. Rắc hành lá thái nhỏ và tiêu, tắt bếp.`,
  },
  "Canh bí đỏ thịt băm": {
    source: "https://hoanghamobile.com/tin-tuc/cach-nau-canh-bi-do/",
    recipe: `Gia vị: 1 thìa cà phê muối, 1 thìa canh nước mắm, 1/4 thìa cà phê hạt tiêu, 2 củ hành khô, 1 thìa canh dầu ăn, hành lá hoặc mùi tàu.
Ướp thịt: Trộn thịt băm với 1 thìa cà phê nước mắm, tiêu và nửa số hành khô băm, để 10 phút.
Sơ chế bí: Gọt vỏ, nạo ruột, rửa sạch, cắt miếng vuông 2–3 cm.
Xào thịt: Phi thơm hành còn lại với dầu trong nồi, cho thịt vào, dùng đũa đánh tơi, đảo 2–3 phút cho săn.
Nấu canh: Đổ 1,2 lít nước vào, đun sôi rồi hớt bọt.
Cho bí: Cho bí và muối vào, để lửa vừa 10–15 phút. Xiên đũa qua dễ dàng là chín. Thích canh sánh thì dầm nát vài miếng bí.
Hoàn thành: Cho nước mắm, nếm lại, rắc hành lá rồi tắt bếp.`,
  },
  "Canh cải nấu thịt băm": {
    source: "https://www.dienmayxanh.com/vao-bep/cach-nau-canh-cai-xanh-thit-bam-thanh-mat-cho-ngay-nong-buc-13338",
    recipe: `Gia vị: 1 thìa cà phê muối, 1 thìa canh nước mắm, 1/4 thìa cà phê hạt tiêu, 1 củ hành khô, 1 thìa canh dầu ăn.
Sơ chế: Cải nhặt lá già, rửa 2–3 lần cho hết đất, cắt khúc 4 cm. Lấy một mẩu gừng bằng ngón tay cái, cạo vỏ, thái sợi mảnh.
Ướp thịt: Trộn thịt băm với 1 thìa cà phê nước mắm, tiêu và hành khô băm, để 10 phút.
Xào thịt: Cho dầu vào nồi, cho thịt vào đánh tơi, đảo 2 phút cho săn.
Nấu nước: Đổ 1,2 lít nước, đun sôi, hớt bọt, nấu nhỏ lửa 5 phút cho nước ngọt.
Nêm trước: Nêm muối và nước mắm cho vừa ăn trước khi cho rau, vì rau chín rất nhanh.
Cho cải: Bật lửa lớn, cho cải và gừng vào, dìm xuống, mở vung. Sôi lại thì đun thêm 1–2 phút rồi tắt bếp ngay để cải xanh, không nồng.`,
  },
  "Canh cua rau đay": {
    source: "https://vnexpress.net/doi-song-cooking-canh-cua-4462675.html",
    recipe: `Gia vị: 1 thìa cà phê rưỡi muối, 1 thìa cà phê nước mắm hoặc mắm tôm.
Lọc cua: Cho cua xay vào 1,2–1,5 lít nước với 1 thìa cà phê muối. Dùng tay bóp kỹ cho thịt cua tan ra, để lắng 3 phút, rót qua rây lấy nước. Làm lại với bã một lần nữa rồi bỏ bã. Muối giúp thịt cua đóng tảng.
Sơ chế rau: Rau đay nhặt lá và ngọn non, rửa sạch, thái nhỏ. Mướp gọt vỏ, thái lát 1 cm.
Đun nước cua: Đun lửa vừa, dùng đũa khuấy nhẹ sát đáy theo một chiều để thịt cua không bén nồi.
Đợi riêu nổi: Khi nước nóng già, thấy thịt cua bắt đầu nổi lên thì ngừng khuấy và hạ lửa nhỏ. Để 3–4 phút cho đóng tảng, gạt nhẹ sang một bên hoặc vớt riêng ra bát.
Cho rau: Tăng lửa vừa, cho mướp vào trước 2 phút, sau đó cho rau đay vào nấu thêm 2 phút.
Hoàn thành: Nêm muối vừa ăn, tắt bếp. Múc canh ra bát, đặt riêu cua lên trên. Ăn với cà pháo rất hợp.
Mẹo: Đứng canh lúc nước sắp sôi, canh cua trào rất nhanh. Không đậy vung.`,
  },
  "Canh khổ qua nhồi thịt": {
    source: "https://vnexpress.net/canh-muop-dang-ham-4645190.html",
    recipe: `Gia vị: 1 thìa canh rưỡi nước mắm, 1 thìa cà phê muối, 1/2 thìa cà phê hạt tiêu, 1/2 thìa cà phê đường, 3 củ hành khô, hành lá, rau mùi.
Sơ chế khổ qua: Rửa sạch, cắt khúc 4–5 cm, dùng thìa nhỏ nạo sạch ruột và lớp màng trắng, vì màng trắng rất đắng. Muốn bớt đắng nữa thì trần nước sôi 1 phút rồi ngâm nước lạnh.
Ngâm mộc nhĩ: Ngâm nước ấm 20 phút cho nở, cắt bỏ chân, rửa sạch, băm nhỏ.
Trộn nhân: Trộn thịt băm với mộc nhĩ, hành khô băm, 1/2 thìa canh nước mắm, tiêu, đường. Quết một chiều vài phút cho dẻo, để 10 phút.
Nhồi thịt: Dùng thìa nhồi chặt nhân vào từng khúc, vuốt phẳng hai đầu. Đừng nhồi phồng quá vì khi chín thịt nở ra.
Nấu canh: Đun sôi 1,5 lít nước, thả khổ qua vào, thêm muối. Sôi lại thì hớt bọt, hạ lửa nhỏ, để hé vung 25–30 phút.
Thử chín: Xiên đũa qua khổ qua thấy mềm. Cắt đôi một khúc xem, thịt bên trong hết hồng là chín.
Hoàn thành: Nêm nốt nước mắm, nếm lại, rắc hành lá, rau mùi rồi tắt bếp.`,
  },
  "Canh khoai tây sườn": {
    source: "https://baovanhoa.vn/am-thuc/huong-dan-cach-nau-canh-suon-rau-cu-46900.html",
    recipe: `Gia vị: 1 thìa cà phê muối, 1 thìa canh nước mắm, 1/4 thìa cà phê hạt tiêu, 2 củ hành khô, hành lá, rau mùi.
Chần sườn: Sườn chặt miếng, cho vào nồi nước lạnh, đun sôi 2–3 phút, đổ nước đi, rửa sạch.
Hầm sườn: Cho sườn, hành khô đập dập và 1/2 thìa cà phê muối vào 1,5–1,8 lít nước. Sôi thì hớt bọt, hạ lửa nhỏ, để hé vung 35 phút.
Sơ chế củ: Khoai tây, cà rốt gọt vỏ, cắt miếng 3 cm. Khoai cắt xong ngâm nước cho khỏi thâm.
Cho củ: Cho cà rốt vào nấu 5 phút, rồi cho khoai tây vào nấu thêm 10–15 phút lửa vừa nhỏ.
Thử chín: Xiên đũa qua khoai và cà rốt dễ dàng, sườn mềm róc xương là được. Đừng khuấy nhiều kẻo khoai nát, nước đục.
Hoàn thành: Nêm nước mắm và muối cho vừa, rắc hành lá, rau mùi, tiêu.`,
  },
  "Canh mồng tơi nấu tôm": {
    source: "https://www.dienmayxanh.com/vao-bep/cach-nau-canh-mong-toi-nau-tom-tuoi-thanh-mat-sieu-don-gian-09728",
    recipe: `Gia vị: 1 thìa cà phê muối, 1 thìa canh nước mắm, 1/4 thìa cà phê hạt tiêu, 2 củ hành khô, 1 thìa canh dầu ăn.
Sơ chế tôm: Bóc vỏ, bỏ đầu, rút chỉ lưng, rửa sạch rồi đập dập băm sơ. Ướp một nhúm muối và tiêu 10 phút. Vỏ và đầu có thể giã với ít nước, lọc lấy nước nấu canh cho ngọt.
Sơ chế rau: Mồng tơi nhặt lá và ngọn non, rửa nhẹ tay, thái khúc 3–4 cm.
Xào tôm: Phi thơm hành khô băm với dầu trong nồi, cho tôm vào đảo 1–2 phút cho đỏ.
Nấu nước: Đổ 1,2 lít nước (cả nước lọc vỏ tôm), đun sôi, hớt sạch bọt, nấu nhỏ lửa 5 phút. Nêm muối, nước mắm cho vừa.
Cho rau: Bật lửa lớn, cho mồng tơi vào, dìm xuống, mở vung. Sôi lại 1–2 phút, rau mềm thì tắt bếp ngay kẻo rau nhũn và nhớt.`,
  },
  "Canh ngao nấu chua": {
    source: "https://vnexpress.net/doi-song-cooking-canh-ngao-chua-nau-dua-4298537.html",
    recipe: `Gia vị: 1 thìa canh nước mắm, 1/2 thìa cà phê muối, 1 thìa cà phê đường, 2 củ hành khô, 2–3 quả sấu hoặc 1 thìa canh nước cốt me (nếu thích chua), 1 thìa canh dầu ăn, hành lá, ớt.
Ngâm ngao: Ngâm ngao trong nước muối loãng với vài lát ớt 1–2 giờ cho nhả cát. Cọ vỏ, rửa sạch. Bỏ những con vỡ hoặc mở sẵn mà gõ vào không khép lại.
Luộc ngao: Cho ngao vào nồi với 1,2 lít nước, đun lửa lớn, đậy vung. Ngao há miệng thì tắt bếp, vớt ra ngay để khỏi dai. Bỏ con nào không mở.
Lấy nước trong: Để nồi nước lắng 5 phút rồi rót nhẹ sang nồi khác, bỏ cặn cát dưới đáy. Gỡ lấy thịt ngao.
Chuẩn bị rau quả: Cà chua bổ múi cau, dứa thái miếng mỏng, thì là và hành lá cắt nhỏ.
Xào cà chua: Phi thơm hành khô, cho cà chua và chút nước mắm vào xào 3 phút cho mềm, thêm dứa đảo 1 phút.
Nấu canh: Đổ nước ngao và sấu vào, đun sôi 5–7 phút, hớt bọt. Sấu mềm thì vớt ra dầm lấy nước chua. Nêm muối, đường. Nước ngao vốn mặn nên nêm từ từ.
Hoàn thành: Cho thịt ngao vào, sôi lại là tắt bếp. Rắc thì là, hành lá, ớt.`,
  },
  "Canh rau ngót thịt băm": {
    source: "https://www.dienmayxanh.com/vao-bep/cach-nau-canh-rau-ngot-thit-bam-thanh-mat-don-gian-cho-bua-10653",
    recipe: `Gia vị: 1 thìa cà phê muối, 1 thìa canh nước mắm, 1/4 thìa cà phê hạt tiêu, 1 củ hành khô, 1 thìa canh dầu ăn.
Sơ chế rau: Tuốt lấy lá, bỏ cành, rửa 2–3 lần nước. Dùng hai tay vò nhẹ cho lá hơi dập, như vậy rau mềm và canh ngọt hơn.
Ướp thịt: Trộn thịt băm với 1 thìa cà phê nước mắm, tiêu, để 10 phút.
Xào thịt: Phi thơm hành khô với dầu, cho thịt vào đánh tơi, đảo 2 phút cho săn.
Nấu nước: Đổ 1,2 lít nước, đun sôi, hớt hết bọt, nấu thêm 3–5 phút lửa nhỏ.
Cho rau: Bật lửa lớn, cho rau ngót vào, nấu 3–5 phút tới khi lá mềm mà vẫn xanh.
Hoàn thành: Nêm muối, nước mắm, nếm vừa ăn rồi tắt bếp.`,
  },
  "Canh rong biển đậu phụ": {
    source: "https://www.dienmayxanh.com/vao-bep/cach-nau-canh-rong-bien-thit-bam-dau-hu-ngon-khong-tanh-tai-09753",
    recipe: `Gia vị: 1 thìa canh xì dầu, 1/2 thìa cà phê muối, 1 thìa cà phê dầu mè, 1/4 thìa cà phê hạt tiêu, 3 tép tỏi, 1 thìa canh dầu ăn, hành lá.
Ngâm rong biển: Ngâm trong nhiều nước lạnh 10–15 phút, rong sẽ nở ra gấp nhiều lần. Rửa 2 lần cho bớt mặn và tanh, vắt ráo, cắt khúc 4 cm.
Chuẩn bị đậu và thịt: Đậu cắt miếng vuông 2 cm. Thịt băm ướp 1 thìa cà phê xì dầu và tiêu 10 phút.
Xào: Phi thơm tỏi băm, cho thịt vào đánh tơi, đảo 2 phút. Cho rong biển vào xào cùng 1–2 phút cho hết tanh.
Nấu canh: Đổ 1,2 lít nước, đun sôi, hớt bọt, để lửa vừa nhỏ 10 phút cho rong mềm và nước ngọt.
Cho đậu: Cho đậu vào, nấu nhẹ 3–5 phút, tránh khuấy mạnh làm vỡ đậu.
Hoàn thành: Nêm xì dầu và muối, nếm lại vì rong biển đã mặn sẵn. Tắt bếp, cho dầu mè và hành lá.`,
  },
  "Canh trứng cà chua": {
    source: "https://fptshop.com.vn/tin-tuc/dien-may/canh-trung-ca-chua-162654",
    recipe: `Gia vị: 1 thìa cà phê muối, 1 thìa cà phê nước mắm, 1/2 thìa cà phê đường, 1/4 thìa cà phê hạt tiêu, 1 củ hành khô, 1 thìa canh dầu ăn.
Chuẩn bị: Cà chua bổ múi cau. Hành lá thái nhỏ. Đập trứng ra bát, thêm một nhúm muối, đánh nhẹ cho tan.
Xào cà chua: Phi thơm hành khô với dầu, cho cà chua và chút muối vào, xào lửa vừa 3–4 phút cho mềm, ra màu đỏ.
Nấu nước: Đổ 1 lít nước, đun sôi rồi hạ lửa vừa 5 phút. Nêm muối, nước mắm, đường cho vừa ăn trước khi cho trứng.
Đổ trứng: Cho nước sôi lại, dùng muôi khuấy nhẹ một vòng tạo xoáy. Rót trứng từ từ thành dòng mảnh qua đầu đũa. Chờ 5–10 giây rồi mới khuấy nhẹ, trứng sẽ thành vân mây.
Hoàn thành: Sôi lại là tắt bếp ngay cho trứng mềm. Rắc hành lá và tiêu.
Mẹo: Khuấy ngay lúc vừa đổ trứng thì nước canh bị đục.`,
  },
  "Chả lá lốt": {
    source: "https://vnexpress.net/cha-la-lot-mon-dan-da-van-nguoi-me-4464943.html",
    recipe: `Gia vị: 2 thìa cà phê nước mắm, 1/2 thìa cà phê muối, 1 thìa cà phê hạt tiêu, 1/2 thìa cà phê đường, 2 củ hành khô, 1 nắm hành lá, dầu ăn. Chấm: nước mắm tỏi ớt.
Chuẩn bị lá: Ngắt lá lốt, chừa lại một đoạn cuống ngắn. Rửa sạch, lau khô. Chọn lá to lành để cuốn, lá nhỏ và rách thái chỉ để trộn nhân.
Trộn nhân: Trộn thịt băm (nên có cả mỡ) với lá lốt thái chỉ, hành băm, nước mắm, muối, tiêu, đường và 1 thìa canh dầu ăn. Quết đều tay cho dẻo, để 15 phút.
Cuốn chả: Đặt mặt bóng của lá xuống dưới. Múc 1 thìa canh nhân đặt ở phía đầu lá, gập hai mép vào rồi cuốn về phía cuống, dài như ngón tay cái. Dùng cuống ghim vào hoặc xiên tăm cho chắc.
Rán chả: Cho dầu láng đáy chảo, lửa vừa nhỏ, đặt mép cuốn xuống dưới trước cho dính lại. Rán 8–10 phút, trở đều các mặt.
Thử chín: Bẻ đôi một chiếc, thịt bên trong hết hồng là chín. Lửa to lá sẽ cháy mà nhân còn sống.
Hoàn thành: Vớt ra giấy thấm dầu, ăn nóng với cơm hoặc bún, chấm nước mắm tỏi ớt.
Mẹo: Dùng nồi chiên không dầu thì phết dầu lên lá, để 180°C trong 10–12 phút, lật một lần.`,
  },
  "Cháo gà": {
    source: "https://hoanghamobile.com/tin-tuc/cach-nau-chao-ga/",
    recipe: `Gia vị: 2 thìa cà phê muối, 1 thìa canh nước mắm, 1/2 thìa cà phê hạt tiêu, 1 củ gừng nhỏ, 3 củ hành khô, rau răm hoặc tía tô.
Sơ chế gà: Xát gà với muối và gừng đập dập, rửa sạch.
Luộc gà: Cho gà vào nồi với 2,5 lít nước lạnh, thêm gừng, 1 củ hành khô đập dập, 1 thìa cà phê muối. Sôi thì hớt bọt, hạ lửa nhỏ, luộc 20–25 phút. Xiên chỗ dày nhất, nước chảy ra trong là chín.
Xé thịt: Vớt gà ra, để nguội, xé miếng vừa ăn, trộn với chút muối, tiêu và rau răm. Xương cho lại vào nồi, hầm thêm 15–20 phút cho ngọt rồi vớt bỏ.
Rang gạo: Gạo vo sạch, để ráo. Rang trong chảo khô lửa nhỏ 3–4 phút tới khi hạt gạo trắng đục, thơm. Cháo nấu từ gạo rang sẽ thơm và không bị nhão.
Nấu cháo: Cho gạo vào nồi nước luộc gà, đun sôi, khuấy vài vòng cho khỏi dính đáy. Hạ lửa nhỏ, để hé vung, nấu 30–40 phút tới khi hạt gạo nở bung. Cứ 5–7 phút khuấy một lần. Đặc quá thì thêm nước sôi.
Phi hành: Hành khô còn lại thái mỏng, phi vàng với dầu.
Hoàn thành: Nêm nước mắm và muối. Múc cháo ra bát, xếp thịt gà, hành lá thái nhỏ, hành phi và tiêu lên trên. Ăn nóng.`,
  },
  "Cháo thịt băm": {
    source: "https://vnexpress.net/bi-quyet-nau-chao-ngon-4501941.html",
    recipe: `Gia vị: 1 thìa cà phê rưỡi muối, 1 thìa canh nước mắm, 1/3 thìa cà phê hạt tiêu, 2 củ hành khô, 1 thìa canh dầu ăn, tía tô nếu có.
Ngâm gạo: Vo sạch gạo, ngâm nước 30 phút cho mau nhừ, rồi để ráo. Thích cháo sánh thì thay 1/5 gạo tẻ bằng gạo nếp.
Nấu cháo: Đun sôi 2 lít nước, cho gạo và 1 thìa cà phê muối vào, khuấy cho khỏi dính. Sôi lại thì hạ lửa nhỏ, để hé vung 30–40 phút, thỉnh thoảng khuấy sát đáy nồi.
Ướp thịt: Trộn thịt băm với 1 thìa cà phê nước mắm, tiêu và nửa số hành khô băm, để 15 phút.
Xào thịt: Phi thơm hành còn lại với dầu, cho thịt vào đánh tơi, xào 3–4 phút cho chín và thơm. Muốn nhẹ bụng thì bỏ bước xào, hoà thịt sống với ít nước lạnh cho tơi rồi đổ vào cháo.
Nấu cùng: Khi hạt gạo nở nhuyễn, cho thịt vào, khuấy đều, đun nhỏ lửa thêm 10 phút cho thịt chín kỹ.
Hoàn thành: Nêm nước mắm và muối cho vừa. Múc ra bát, rắc hành lá, tía tô, tiêu, ăn nóng.`,
  },
  "Cơm rang trứng": {
    source: "https://vnexpress.net/doi-song-cooking-com-rang-trung-4668997.html",
    recipe: `Gia vị: 1 thìa canh nước mắm, 1/2 thìa cà phê muối, 1/3 thìa cà phê hạt tiêu, 2 củ hành khô, 3 thìa canh mỡ hoặc dầu ăn. Cần sẵn 4 bát cơm nguội.
Chuẩn bị cơm: Dùng cơm nấu hơi khô, để tủ lạnh qua đêm là ngon nhất. Bóp nhẹ cho hạt cơm rời ra, không còn cục.
Chuẩn bị nhân: Lạp xưởng thái hạt lựu hoặc lát mỏng. Hành khô thái mỏng, hành lá thái nhỏ. Trứng đánh tan với một nhúm muối và tiêu.
Trộn trứng vào cơm: Lấy khoảng 1/3 chỗ trứng trộn đều với cơm. Trứng bọc quanh hạt cơm giúp cơm vàng và tơi.
Xào lạp xưởng: Cho lạp xưởng vào chảo với 1 thìa cà phê dầu, lửa vừa nhỏ, đảo 3–4 phút cho ra mỡ và thơm. Trút ra bát.
Rán trứng: Phi thơm hành khô với mỡ, đổ chỗ trứng còn lại vào, đảo nhanh cho thành miếng nhỏ.
Rang cơm: Trứng vừa đông thì cho cơm vào. Để lửa vừa, vừa đảo vừa dùng lưng xẻng miết nhẹ cho tơi, rang 7–10 phút tới khi hạt cơm săn, nảy trong chảo.
Hoàn thành: Cho lạp xưởng vào, rưới nước mắm quanh thành chảo cho dậy mùi, nêm muối. Rắc hành lá, tiêu, đảo đều rồi tắt bếp. Ăn với dưa chuột hoặc dưa chua.`,
  },
  "Củ cải luộc": {
    source: "https://nhathuoclongchau.com.vn/bai-viet/cach-luoc-cu-cai-trang-va-nhung-luu-y-khi-che-bien-cu-cai.html",
    recipe: `Gia vị: 1 thìa cà phê muối. Chấm: nước mắm dầm ớt, nước thịt kho hoặc xì dầu.
Sơ chế: Gọt vỏ hơi dày vì sát vỏ hay hăng và xơ. Rửa sạch, cắt khúc 5 cm rồi bổ thanh dày khoảng 1,5 cm, đều nhau.
Đun nước: Đun sôi 1,5 lít nước với muối. Nước phải ngập củ cải.
Luộc: Cho củ cải vào, sôi lại thì để lửa vừa, mở vung 5 phút đầu cho bay mùi hăng, rồi đậy hé, luộc tổng cộng 10–15 phút.
Thử chín: Xiên đũa qua dễ dàng, miếng củ cải trong ra là được. Thích giòn thì vớt sớm hơn 3–4 phút.
Hoàn thành: Vớt ra để ráo, ăn nóng. Nước luộc rất ngọt, thêm chút muối, hành lá làm canh.`,
  },
  "Đậu cô ve xào thịt bò": {
    source: "https://vnexpress.net/doi-song-cooking-dau-xao-thit-bo-4883405.html",
    recipe: `Gia vị: 1 thìa canh dầu hào, 1 thìa cà phê bột năng, 1/3 thìa cà phê hạt tiêu, 1 thìa canh nước mắm, 1 thìa cà phê muối để chần, 3 thìa canh dầu ăn.
Sơ chế đậu: Ngắt hai đầu, tước xơ hai bên, rửa sạch, thái vát khúc 4–5 cm.
Ướp thịt: Thịt thái mỏng ngang thớ, trộn dầu hào, bột năng, tiêu, ít tỏi băm và 1 thìa canh dầu ăn, để 15 phút.
Chần đậu: Đun sôi nồi nước với muối, cho đậu vào 2–3 phút tới khi xanh đậm. Vớt ra ngâm nước lạnh, để ráo.
Xào thịt: Chảo thật nóng, phi tỏi với 1 thìa canh dầu, cho thịt vào đảo lửa lớn khoảng 1 phút, còn hơi hồng thì trút ra.
Xào đậu: Thêm dầu và nốt tỏi, cho đậu vào xào 3–4 phút với nước mắm và 2 thìa canh nước. Cắn thử hết vị ngái, chín hẳn mới được, vì đậu cô ve còn sống dễ gây đau bụng.
Hoàn thành: Trút thịt vào, đảo 30 giây, nếm lại, rắc tiêu rồi tắt bếp.`,
  },
  "Đậu nhồi thịt": {
    source: "https://vnexpress.net/dau-phu-nhoi-thit-sot-ca-chua-4827576.html",
    recipe: `Gia vị: 1 thìa canh rưỡi nước mắm, 1/2 thìa cà phê muối, 1/3 thìa cà phê hạt tiêu, 1 thìa cà phê đường, 3 củ hành khô, hành lá, dầu ăn.
Khoét đậu: Cắt mỗi bìa đậu làm đôi. Rán sơ các mặt cho vỏ hơi vàng thì khi khoét ít vỡ. Dùng dao rạch một mặt, lấy thìa nhỏ khoét bớt ruột, chừa thành dày khoảng 1 cm.
Trộn nhân: Bóp nát ruột đậu, vắt bớt nước, trộn với thịt băm, nửa số hành khô băm, hành lá, 1/2 thìa canh nước mắm và tiêu.
Nhồi thịt: Nhồi nhân vào đậu, ấn vừa tay, vuốt phẳng miệng. Nhồi đầy quá đậu sẽ nứt.
Rán đậu: Đặt mặt có thịt xuống trước, rán lửa vừa 3–4 phút cho thịt se lại, rồi rán vàng các mặt khác. Gắp ra.
Nấu sốt: Cà chua băm nhỏ. Phi thơm hành còn lại, cho cà chua và muối vào xào 5 phút cho nhuyễn. Thêm 2/3 bát nước, nước mắm còn lại và đường, đun sôi.
Om đậu: Xếp đậu vào sốt, đậy vung, lửa nhỏ 10–15 phút, trở nhẹ một lần. Cắt thử một miếng, thịt hết hồng là chín.
Hoàn thành: Sốt sánh lại thì rắc hành lá, tắt bếp. Ăn nóng với cơm.`,
  },
  "Đậu rán": {
    source: "https://vnexpress.net/doi-song-cooking-dau-ran-4583866.html",
    recipe: `Gia vị: Dầu ăn để rán. Chấm: 2 thìa canh nước mắm với hành lá thái nhỏ và 1 thìa canh dầu nóng, hoặc mắm tôm đánh với chanh, đường, ớt.
Chuẩn bị đậu: Cắt mỗi bìa thành 4–6 miếng dày 2 cm. Xếp lên khăn giấy, thấm khô mọi mặt.
Đun dầu: Cho dầu ngập ít nhất nửa miếng đậu, đun lửa vừa. Nhúng đầu đũa vào thấy sủi tăm quanh đũa là đủ nóng.
Rán mặt đầu: Thả từng miếng cách nhau một chút. Để yên 4–5 phút, khi mặt dưới vàng thì đậu tự róc khỏi chảo.
Rán các mặt còn lại: Lật và rán thêm 4–5 phút cho vàng đều. Lửa vừa thì đậu giòn vỏ mà trong vẫn mềm.
Hoàn thành: Vớt ra rổ hoặc giấy thấm dầu. Ăn nóng với nước mắm hành, hoặc ăn với bún và mắm tôm.
Mẹo: Lật khi mặt dưới chưa vàng thì đậu dính và vỡ, bạn cứ kiên nhẫn đợi.`,
  },
  "Đỗ luộc": {
    source: "https://hoanghamobile.com/tin-tuc/rau-luoc/",
    recipe: `Gia vị: 1 thìa cà phê muối. Chấm: nước mắm dầm ớt, xì dầu hoặc muối vừng.
Sơ chế: Ngắt hai đầu quả đậu, kéo theo để tước xơ hai bên. Rửa sạch, bẻ đôi quả dài.
Đun nước: Đun sôi 2 lít nước với muối, để lửa lớn. Nước nhiều thì đậu xanh và chín đều.
Luộc: Cho đậu vào, dìm ngập, mở vung. Sôi lại thì luộc thêm 4–5 phút, đậu to già thì 6–7 phút.
Thử chín: Cắn thử thấy mềm, không còn sần sật và hết mùi ngái. Đậu cô ve phải chín hẳn, ăn sống dễ đau bụng.
Hoàn thành: Vớt ra, nhúng nhanh qua nước lạnh cho giữ màu xanh, để ráo rồi bày ra đĩa.`,
  },
  "Ếch xào sả ớt": {
    source: "https://fptshop.com.vn/tin-tuc/dien-may/ech-xao-sa-ot-162971",
    recipe: `Gia vị: 1 thìa canh rưỡi nước mắm, 1 thìa cà phê đường, 1/2 thìa cà phê muối, 1/2 thìa cà phê bột nghệ, 1/3 thìa cà phê hạt tiêu, 4 tép tỏi, 2 củ hành khô, 3 thìa canh dầu ăn.
Sơ chế ếch: Mua ếch đã làm sẵn, lột da, bỏ ruột. Rửa với muối và chút giấm, để thật ráo, chặt miếng vừa ăn.
Ướp ếch: Ướp với 1 thìa canh nước mắm, nghệ, tiêu và hành khô băm trong 15 phút.
Chuẩn bị sả ớt: Sả bỏ lớp già, thái lát rồi băm thật nhỏ. Ớt bỏ hạt cho bớt cay, băm nhỏ. Tỏi băm.
Phi sả ớt: Cho dầu, sả và tỏi vào chảo, lửa vừa, đảo khoảng 3 phút cho vàng thơm rồi cho ớt.
Xào ếch: Bật lửa lớn, cho ếch vào đảo 3–4 phút cho săn lại.
Nấu chín: Thêm đường, nước mắm còn lại và 3 thìa canh nước, hạ lửa vừa, đảo thêm 5–6 phút. Thịt ếch phải trắng đục tới tận xương, không còn chỗ hồng.
Hoàn thành: Tăng lửa cho cạn nước, sả ớt bám quanh miếng ếch thì nếm lại rồi tắt bếp.`,
  },
  "Gà chiên nước mắm": {
    source: "https://vnexpress.net/doi-song-cooking-canh-ga-chien-nuoc-mam-4298545.html",
    recipe: `Gia vị ướp: 1/2 thìa cà phê muối, 1/2 thìa cà phê hạt tiêu, 2 thìa canh bột bắp. Sốt: 2 thìa canh nước mắm, 2 thìa canh đường, 1 thìa canh tương ớt, 1 thìa canh dầu hào, 1 thìa canh nước. Dầu ăn để chiên.
Sơ chế gà: Ngâm cánh gà trong nước muối loãng với vài lát gừng 10 phút, rửa sạch. Chặt đôi ở khớp, thấm thật khô.
Ướp gà: Trộn với muối, tiêu, để 15–20 phút. Trước khi chiên thì áo đều một lớp bột bắp mỏng, giũ bớt bột thừa.
Chiên lần một: Đun dầu nóng vừa, cho gà vào chiên lửa vừa nhỏ 8–10 phút cho chín bên trong. Vớt ra để ráo 5 phút.
Chiên lần hai: Tăng lửa vừa lớn, chiên lại 2–3 phút cho vỏ vàng giòn. Cắt thử chỗ dày, sát xương không còn máu đỏ là chín.
Làm sốt: Khuấy tan các thứ trong phần sốt. Tỏi băm, phi vàng với 1 thìa canh dầu trong chảo sạch, đổ sốt vào đun lửa vừa 1–2 phút tới khi sủi bọt và hơi keo.
Áo sốt: Cho gà vào, đảo nhanh 1–2 phút cho sốt bám bóng đều rồi tắt bếp. Rắc tỏi phi lên trên, ăn nóng.
Mẹo: Sốt chỉ đun tới khi hơi keo. Đun lâu đường cháy, sốt đắng và cứng lại.`,
  },
  "Gà kho gừng": {
    source: "https://hoanghamobile.com/tin-tuc/?p=613417",
    recipe: `Gia vị: 3 thìa canh nước mắm, 1 thìa canh rưỡi đường, 1 thìa canh nước hàng, 1/2 thìa cà phê muối, 1/2 thìa cà phê hạt tiêu, 3 củ hành khô, 4 tép tỏi, 2 thìa canh dầu ăn.
Sơ chế gà: Xát gà với muối và chút rượu hoặc chanh, rửa sạch, chặt miếng vừa ăn, để ráo. Gà to thì kho nửa con là đủ một bữa.
Chuẩn bị gừng: Cạo vỏ củ gừng (khoảng 50 g), thái sợi. Chia đôi, nửa để ướp, nửa để cho vào cuối.
Ướp gà: Trộn gà với nước mắm, đường, nước hàng, muối, tiêu, hành tỏi băm và nửa số gừng. Để 30–60 phút.
Xào săn: Đun nóng dầu, cho gà vào (giữ lại nước ướp), để lửa lớn, đảo 5–7 phút cho da vàng và thịt săn.
Kho gà: Đổ nước ướp và thêm nước xâm xấp mặt gà. Sôi thì hớt bọt, hạ lửa nhỏ, đậy hé vung 25–30 phút, thỉnh thoảng đảo. Gà ta già thì cần lâu hơn.
Hoàn thành: Cho nốt gừng, mở vung, kho thêm 5–10 phút tới khi nước sánh lại, bám vào thịt. Xiên miếng dày không còn nước hồng là chín. Nếm lại rồi tắt bếp.`,
  },
  "Gà luộc": {
    source: "https://vnexpress.net/doi-song-cooking-luoc-ga-4298413.html",
    recipe: `Gia vị: 1 thìa canh muối, 1 củ gừng, 3 củ hành khô, 1 thìa cà phê bột nghệ, 1 thìa canh mỡ gà. Chấm: 2 thìa cà phê muối, 1 thìa cà phê tiêu, nước cốt chanh, ớt.
Sơ chế gà: Xát muối và chanh hoặc gừng khắp trong ngoài con gà, rửa sạch, để ráo. Lấy hết mỡ và máu đọng trong bụng.
Xếp nồi: Chọn nồi vừa con gà. Đặt gà úp bụng xuống, đổ nước lạnh ngập gà. Cho gừng, hành khô đập dập và 1 thìa canh muối. Luộc từ nước lạnh thì da không nứt.
Đun sôi: Để lửa vừa cho nước nóng dần. Khi sôi thì hớt sạch bọt và hạ lửa nhỏ ngay, nước chỉ sủi lăn tăn. Sôi mạnh sẽ rách da.
Luộc: Tính từ lúc sôi, gà 1,2–1,5 kg luộc 15–20 phút, gà 2 kg khoảng 25–30 phút. Giữa chừng lật gà một lần.
Ngâm gà: Tắt bếp, đậy kín vung, ngâm thêm 15–20 phút cho chín mọng.
Thử chín: Xiên đũa vào chỗ dày nhất của đùi. Nước chảy ra trong là chín, còn hồng thì đun nhỏ lửa thêm 5–10 phút rồi thử lại.
Làm da vàng giòn: Vớt gà nhúng vào nước lạnh có đá 5–10 phút, để ráo. Hoà nghệ với mỡ gà nóng, phết một lớp mỏng lên da.
Hoàn thành: Gà nguội hẳn mới chặt thì miếng thịt không nát. Rắc lá chanh thái chỉ thật mảnh, chấm muối tiêu chanh. Nước luộc để nấu canh, cháo hoặc miến.`,
  },
  "Gà rang sả ớt": {
    source: "https://www.dienmayxanh.com/vao-bep/cach-lam-thit-ga-rang-sa-ot-thom-ngon-dam-da-dam-bao-ca-nha-23278",
    recipe: `Gia vị: 2 thìa canh nước mắm, 1 thìa canh đường, 1/2 thìa cà phê muối, 1/2 thìa cà phê bột nghệ, 1/2 thìa cà phê hạt tiêu, 5 tép tỏi, 3 thìa canh dầu ăn.
Sơ chế gà: Xát muối gừng, rửa sạch, chặt miếng nhỏ hơn khi kho để mau ngấm, để thật ráo.
Chuẩn bị sả ớt: Sả bỏ lớp già, thái lát rồi băm nhỏ. Ớt, tỏi băm nhỏ.
Ướp gà: Trộn gà với nước mắm, đường, muối, nghệ, tiêu, nửa số sả và tỏi. Để ít nhất 30 phút.
Phi sả: Cho dầu và chỗ sả, tỏi, ớt còn lại vào chảo, lửa vừa nhỏ, đảo 2–3 phút cho vàng thơm. Vớt ra một nửa để rắc sau.
Rang gà: Bật lửa lớn, cho gà vào đảo 5–7 phút cho săn và hơi vàng cạnh.
Làm chín: Thêm nửa bát nước, đậy nắp, hạ lửa vừa nhỏ 15–20 phút, thỉnh thoảng đảo. Xiên miếng dày nhất không còn nước hồng là chín.
Hoàn thành: Mở nắp, tăng lửa, đảo liên tục tới khi cạn nước, gà vàng óng và sả bám quanh. Rắc sả ớt đã phi, tắt bếp.`,
  },
  "Giá đỗ xào thịt": {
    source: "https://www.dienmayxanh.com/vao-bep/cach-lam-thit-lon-thit-heo-xao-gia-do-don-gian-gion-ngon-hap-13051",
    recipe: `Gia vị: 1 thìa canh nước mắm, 1/2 thìa cà phê muối, 1/3 thìa cà phê hạt tiêu, 1/2 thìa cà phê đường, 3 tép tỏi, 2 thìa canh dầu ăn.
Sơ chế: Giá nhặt bỏ vỏ đậu và rễ dài, rửa sạch, để thật ráo. Hành lá cắt khúc 4 cm, tỏi băm.
Ướp thịt: Thịt thái lát mỏng ngang thớ, ướp nửa số nước mắm, tiêu, đường, chút tỏi trong 10–15 phút.
Xào thịt: Phi thơm tỏi, cho thịt vào xào lửa lớn 3–4 phút tới khi chín hẳn, trút ra bát.
Xào giá: Đun chảo thật nóng, thêm ít dầu, cho giá vào đảo liên tục đúng 1 phút.
Hoàn thành: Trút thịt lại, cho nốt nước mắm, muối và hành lá, đảo nhanh 30 giây rồi tắt bếp. Trút ngay ra đĩa để giá còn giòn.
Mẹo: Giá xào lâu hoặc lửa nhỏ sẽ ra nước. Thà hơi tái một chút, giá còn chín thêm trên đĩa.`,
  },
  "Gỏi cuốn": {
    source: "https://vnexpress.net/doi-song-cooking-goi-cuon-thap-cam-4564379.html",
    recipe: `Gia vị: 1 thìa cà phê muối, 1 nhánh gừng, 2 củ hành khô. Nước chấm: 3 thìa canh nước mắm, 3 thìa canh đường, 3 thìa canh nước cốt chanh, 12 thìa canh nước lọc, tỏi, ớt. Rau thơm: húng, tía tô, mùi, hẹ.
Luộc thịt: Cho thịt vào nồi nước ngập với gừng, hành khô đập dập, muối. Sôi thì hạ lửa nhỏ, luộc 25–30 phút. Xiên đũa thấy nước trong là chín. Ngâm nước lạnh 5 phút cho trắng, để nguội, thái lát thật mỏng.
Luộc tôm: Cho tôm vào nước sôi có chút muối, 2–3 phút tôm đỏ và cong lại thì vớt ra. Bóc vỏ, chẻ dọc làm đôi, bỏ chỉ đen.
Chuẩn bị rau bún: Xà lách, rau thơm rửa sạch, vẩy thật ráo, vì rau ướt làm bánh tráng rách. Bún gỡ rời.
Pha nước chấm: Khuấy đường với nước lọc cho tan, cho chanh, nước mắm, nếm lại, cuối cùng thả tỏi ớt băm.
Làm mềm bánh tráng: Nhúng nhanh bánh qua đĩa nước 1–2 giây rồi trải ra thớt. Lúc đầu còn cứng, chừng 20 giây là mềm. Ngâm lâu bánh sẽ nhũn.
Cuốn: Đặt xà lách, rau thơm, ít bún và thịt ở mép gần mình. Cuốn một vòng, gập hai bên vào, xếp 2–3 nửa con tôm mặt đỏ xuống dưới rồi cuốn chặt tiếp cho hết.
Hoàn thành: Xếp ra đĩa không để dính nhau, ăn ngay với nước chấm hoặc tương đậu pha lạc.`,
  },
  "Hủ tiếu": {
    source: "https://vnexpress.net/hu-tieu-nam-vang-4605412.html",
    recipe: `Gia vị: 1 thìa cà phê rưỡi muối, 2 thìa canh nước mắm, 1 thìa canh đường phèn, 1/2 thìa cà phê hạt tiêu, 3 củ hành khô, 1 củ tỏi, dầu ăn, hành lá, chanh, ớt.
Sơ chế: Tôm bóc vỏ, giữ lại đầu và vỏ, rút chỉ lưng. Thịt băm ướp 1 thìa canh nước mắm, tiêu, hành băm 10 phút. Hủ tiếu khô ngâm nước lạnh 20–30 phút cho mềm.
Phi tỏi: Tỏi băm, phi vàng lửa nhỏ với 4 thìa canh dầu, vớt tỏi ra, giữ lại dầu tỏi.
Nấu nước dùng: Xào đầu và vỏ tôm với 1 thìa canh dầu 3 phút cho đỏ thơm, đổ 2 lít nước, đun nhỏ lửa 20 phút rồi lọc bỏ vỏ. Có nước hầm xương thì dùng thay nước lọc, sẽ ngọt hơn nhiều.
Nấu thịt băm: Múc một muôi nước dùng ra bát thịt băm, khuấy tơi rồi đổ vào nồi đang sôi. Hớt bọt, nấu 5 phút. Nêm muối, nước mắm, đường phèn, nếm đậm hơn canh một chút.
Chần tôm: Thả tôm vào nồi nước dùng 2 phút, tôm đỏ và cong thì vớt ra.
Trụng hủ tiếu: Đun nồi nước sôi riêng, trụng từng phần hủ tiếu 30 giây tới 1 phút cho mềm dai, vẩy ráo, trộn với 1 thìa cà phê dầu tỏi cho khỏi dính.
Hoàn thành: Cho giá, hủ tiếu vào tô, xếp tôm và thịt lên, chan nước dùng thật nóng. Rắc tỏi phi, hành lá, tiêu, ăn với chanh ớt.`,
  },
  "Khoai tây xào": {
    source: "https://vtcnews.vn/meo-xao-khoai-tay-khong-bi-nat-ar967704.html",
    recipe: `Gia vị: 2/3 thìa cà phê muối, 1 thìa cà phê nước mắm, 1/4 thìa cà phê hạt tiêu, 3 tép tỏi, 3 thìa canh dầu ăn.
Sơ chế: Khoai gọt vỏ, bỏ mắt. Thái sợi to bằng đầu đũa hoặc miếng mỏng nửa phân. Rửa 2 lần nước cho hết bột, vì bột làm khoai dính chảo. Bỏ những củ mọc mầm hoặc vỏ xanh.
Luộc sơ: Cho khoai vào nước sôi có chút muối 2–3 phút, vừa hơi mềm thì vớt, xả nước lạnh, để thật ráo.
Phi tỏi: Đun chảo thật nóng rồi mới cho dầu, cho tỏi băm vào phi thơm.
Xào khoai: Cho khoai vào dàn đều, lửa vừa, để yên 2 phút cho xém mặt rồi mới đảo. Xào 6–8 phút, đảo nhẹ và ít lần để khoai không nát.
Hoàn thành: Khoai vàng cạnh, cắn mềm thì nêm muối, nước mắm, tiêu. Cho hành lá cắt khúc vào, đảo đều rồi tắt bếp.`,
  },
  "Lẩu gà lá é": {
    source: "https://vnexpress.net/lau-ga-la-e-4545655.html",
    recipe: `Gia vị: 2 thìa canh nước mắm, 2 thìa cà phê muối, 1 thìa canh đường phèn, 1/2 thìa cà phê hạt tiêu, 1 củ tỏi, 3 củ hành khô, 3 cây sả, 5–7 quả ớt xiêm xanh, 2 thìa canh dầu ăn.
Sơ chế gà: Xát gà với muối và chanh, rửa sạch, chặt miếng vừa ăn, để ráo.
Sơ chế lá é: Nhặt lấy lá và ngọn non, rửa sạch, để ráo. Giữ lại phần cọng, rửa sạch để nấu nước dùng.
Làm muối lá é: Giã một nắm lá é với ớt xiêm và 2 thìa cà phê muối. Lấy 1 thìa canh để ướp gà, phần còn lại vắt chanh làm đồ chấm.
Ướp gà: Trộn gà với phần muối lá é vừa lấy, 1 thìa canh nước mắm, tiêu, nửa số hành tỏi băm. Để 30 phút.
Xào gà: Phi thơm hành tỏi còn lại và sả đập dập với dầu. Cho gà vào xào lửa lớn 5–7 phút cho săn.
Nấu nước lẩu: Đổ 2,5 lít nước, thả cọng lá é buộc bó vào. Sôi thì hớt bọt, hạ lửa nhỏ, nấu 25–30 phút tới khi gà mềm. Vớt bỏ cọng lá é, nêm nước mắm, muối, đường phèn cho vừa.
Ăn lẩu: Nấm bào ngư xé miếng, cho vào nồi đun sôi 3–5 phút. Khi ăn, vò nhẹ lá é rồi nhúng tới đâu ăn tới đó cho thơm. Dùng với bún, chấm muối lá é.`,
  },
  "Lẩu thái hải sản": {
    source: "https://vnexpress.net/doi-song-cooking-nuoc-lau-thai-chua-cay-4694976.html",
    recipe: `Gia vị: 1 gói gia vị lẩu Thái (hoặc 2 thìa canh sa tế và 2 thìa canh tương ớt), 3 thìa canh nước mắm, 1–2 thìa canh đường, 4 thìa canh nước cốt chanh hoặc me, 1 củ riềng, 6 lá chanh, 1 củ tỏi, 3 quả cà chua, 3 quả ớt, 2 thìa canh dầu ăn.
Ngâm ngao: Ngâm ngao với nước muối loãng và vài lát ớt 1–2 giờ, cọ sạch vỏ, bỏ con vỡ hoặc chết.
Sơ chế hải sản: Tôm cắt râu, rút chỉ lưng. Mực bỏ túi mực, mắt, răng, lột da, thái khoanh. Tất cả để ráo, bày ra đĩa, để tủ lạnh cho tới lúc ăn.
Sơ chế rau nấm: Nấm kim châm cắt gốc, xé nhỏ, rửa nhanh. Rau muống nhặt sạch, rửa, để ráo.
Xào sốt: 1 cây sả băm, 2 cây đập dập. Phi thơm tỏi và sả băm với dầu, cho cà chua băm vào xào 5 phút cho nhuyễn, thêm sa tế hoặc gói gia vị, đảo 1 phút cho lên màu đỏ.
Nấu nước lẩu: Đổ 2 lít nước (nước hầm xương thì ngon hơn), cho sả đập dập, riềng thái lát, lá chanh vò nhẹ, ớt. Đun sôi rồi để lửa nhỏ 15 phút.
Nêm: Cho nước mắm, đường. Tắt bớt lửa rồi mới cho nước cốt chanh để khỏi đắng. Nếm phải rõ cả chua, cay, mặn, ngọt.
Ăn lẩu: Đun sôi trên bếp giữa bàn. Cho ngao vào trước, rồi tôm và mực khoảng 2–3 phút tới khi tôm đỏ, mực trắng đục và ngao há miệng. Sau đó nhúng nấm, rau. Ăn với bún hoặc mì. Luôn để nước sôi lại sau mỗi lần nhúng đồ sống.`,
  },
  "Mì Quảng": {
    source: "https://hoanghamobile.com/tin-tuc/cach-nau-mi-quang/",
    recipe: `Gia vị: 2 thìa canh rưỡi nước mắm, 1 thìa cà phê bột nghệ, 1 thìa cà phê đường, 1/2 thìa cà phê muối, 1/2 thìa cà phê hạt tiêu, 4 củ hành khô, 4 tép tỏi, 4 thìa canh dầu lạc. Ăn kèm: lạc rang, bánh tráng nướng, rau sống, chanh, ớt.
Sơ chế: Luộc trứng cút 5 phút, ngâm nước lạnh, bóc vỏ. Tôm cắt râu, rút chỉ lưng. Thịt thái miếng mỏng vừa ăn.
Ướp: Ướp thịt và tôm với nước mắm, nghệ, đường, tiêu, nửa số hành tỏi băm trong 20–30 phút.
Xào nhân: Phi thơm hành tỏi còn lại với dầu lạc, vớt ra ít dầu để trộn mì. Cho thịt vào xào lửa lớn 4–5 phút cho săn, cho tôm vào xào thêm 2 phút tới khi đỏ. Gắp tôm ra để riêng cho khỏi khô.
Nấu nước nhân: Đổ 800 ml nước hoặc nước hầm xương vào chảo thịt, đun sôi, hớt bọt, để lửa nhỏ 15 phút cho thịt mềm.
Nêm: Cho trứng cút và tôm vào, đun thêm 3–5 phút. Nêm muối cho đậm hơn canh, vì mì Quảng chỉ chan ít nước.
Trụng mì: Trụng mì qua nước sôi vài giây, vẩy ráo, trộn với 1 thìa canh dầu hành cho khỏi dính.
Hoàn thành: Lót rau sống dưới tô, cho mì, xếp thịt, tôm, trứng cút. Chan nước xâm xấp nửa tô. Rắc lạc rang giã dập, hành lá, bẻ bánh tráng nướng vào, vắt chanh rồi trộn đều.`,
  },
  "Mì xào bò": {
    source: "https://vnexpress.net/doi-song-cooking-mi-tom-xao-bo-4493944.html",
    recipe: `Gia vị ướp: 1 thìa canh dầu hào, 1 thìa cà phê bột năng, 1/3 thìa cà phê tiêu. Sốt: 1 thìa canh dầu hào, 1 thìa canh xì dầu, 1 thìa canh tương ớt, 1/2 thìa canh đường, 6 thìa canh nước. Thêm 5 tép tỏi, 4 thìa canh dầu ăn.
Ướp thịt: Thịt bò thái mỏng ngang thớ, trộn gia vị ướp và 1 thìa canh dầu ăn, để 15 phút.
Chuẩn bị rau: Cải ngọt rửa sạch, cắt khúc 5 cm, tách cọng và lá. Tỏi băm. Có cà rốt, hành tây thì thái sợi thêm.
Trụng mì: Đun nước sôi, cho mì vào khoảng 1–2 phút, dùng đũa gỡ rời, vừa mềm còn dai thì vớt ngay. Xả nước lạnh, để thật ráo, trộn 1 thìa cà phê dầu cho khỏi dính. Không dùng gói gia vị của mì để khỏi mặn.
Pha sốt: Khuấy đều các thứ trong phần sốt.
Xào thịt: Chảo thật nóng, phi nửa số tỏi, cho thịt vào đảo lửa lớn khoảng 1 phút, còn hơi hồng thì trút ra.
Xào rau: Thêm dầu, phi nốt tỏi, cho cọng cải vào 1 phút rồi cho lá, đảo thêm 1 phút.
Xào mì: Cho mì và nước sốt vào, dùng đũa xới đều 2 phút cho mì ngấm và ráo nước.
Hoàn thành: Trút thịt vào, đảo nhanh 30 giây, nếm lại, rắc tiêu rồi tắt bếp. Ăn nóng.`,
  },
  "Miến gà": {
    source: "https://vnexpress.net/mien-ga-am-nong-ngay-dong-4827824.html",
    recipe: `Gia vị: 2 thìa cà phê muối, 1 thìa canh rưỡi nước mắm, 1/3 thìa cà phê hạt tiêu, 1 củ gừng, 3 củ hành khô, rau mùi hoặc rau răm, chanh, ớt.
Sơ chế: Xát gà với muối và gừng, rửa sạch. Nướng hành khô và nửa củ gừng cho thơm, cạo lớp cháy.
Luộc gà: Cho gà vào nồi với 2,5 lít nước, thêm hành, gừng, 1 thìa cà phê muối. Sôi thì hớt bọt, hạ lửa nhỏ, luộc 15–20 phút, tắt bếp ngâm thêm 15 phút. Xiên đùi thấy nước trong là chín.
Lọc thịt: Vớt gà ngâm nước lạnh 5 phút cho giòn da. Lọc lấy thịt, thái hoặc xé miếng.
Nấu nước dùng: Cho xương gà lại vào nồi, đun nhỏ lửa, mở vung 30 phút, hớt bọt và bớt mỡ. Vớt bỏ xương, nêm nước mắm và muối cho vừa.
Chuẩn bị miến: Ngâm miến trong nước lạnh 15–20 phút cho mềm, cắt khúc dài khoảng 15 cm. Hành lá, rau mùi thái nhỏ, đầu hành trắng chẻ nhỏ.
Chần miến: Cho từng phần miến vào nước sôi 20–30 giây, vừa trong là vớt ngay, để lâu miến nát.
Hoàn thành: Cho miến vào bát, xếp thịt gà, hành, rau mùi, chan nước dùng thật nóng, rắc tiêu. Ăn với chanh ớt.`,
  },
  "Mực hấp gừng": {
    source: "https://vnexpress.net/doi-song-cooking-muc-hap-bia-4672153.html",
    recipe: `Gia vị: 1/3 thìa cà phê muối, 1/4 thìa cà phê hạt tiêu, 2 thìa canh rượu trắng, 2 cây sả nếu có. Chấm: 3 thìa canh nước mắm, 2 thìa canh đường, 1 thìa canh nước cốt chanh, gừng băm, ớt.
Sơ chế mực: Rút nhẹ đầu mực ra khỏi thân, bỏ túi mực, bỏ mắt và răng, rút xương sống trong suốt. Bóp với rượu và vài lát gừng 2 phút cho hết tanh, rửa sạch, để ráo.
Khía mực: Khía nhẹ các đường ngang trên thân cho mau chín và đẹp, không cắt đứt.
Chuẩn bị gừng: Gừng cạo vỏ, một nửa thái sợi để hấp, một phần băm nhỏ làm nước chấm. Sả đập dập, cắt khúc.
Ướp nhanh: Rắc muối, tiêu và một nửa gừng sợi lên mực, để 5–10 phút.
Hấp: Lót sả và gừng dưới đĩa, xếp mực lên. Nước trong nồi sôi mạnh mới cho đĩa vào, đậy kín, lửa lớn 6–8 phút, mực to thì 8–10 phút.
Thử chín: Mực trắng đục, cuộn lại và săn là chín. Hấp quá lâu mực sẽ dai và teo nhỏ.
Làm nước chấm: Khuấy nước mắm, đường, chanh với 1 thìa canh nước ấm, cho gừng băm và ớt. Ăn mực ngay khi nóng.`,
  },
  "Mực xào dứa": {
    source: "https://voh.com.vn/nau-nuong/muc-xao-dua-336259.html",
    recipe: `Gia vị: 1 thìa canh rưỡi nước mắm, 1 thìa cà phê đường, 1/3 thìa cà phê hạt tiêu, 5 tép tỏi, 1 nhánh gừng, 2 thìa canh rượu trắng, 3 thìa canh dầu ăn, 1 quả cà chua nếu thích.
Sơ chế mực: Bỏ túi mực, mắt, răng, lột da. Bóp với rượu và gừng, rửa sạch. Mổ phẳng thân mực, khía ca rô ở mặt trong rồi cắt miếng 3x5 cm.
Trụng mực: Đun sôi nước với vài lát gừng, thả mực vào 20–30 giây, mực vừa cuộn lại thì vớt ngay ra nước lạnh. Để thật ráo, như vậy khi xào không ra nước.
Chuẩn bị rau quả: Dứa bỏ mắt, bỏ lõi, thái miếng mỏng. Cần cắt khúc 4 cm. Tỏi băm.
Xào mực: Chảo thật nóng, phi nửa số tỏi với dầu, cho mực vào đảo lửa lớn 1 phút, trút ra.
Xào dứa: Cho thêm dầu và tỏi, cho dứa vào xào 2 phút cho thơm, thêm nước mắm và đường.
Hoàn thành: Cho cần vào đảo 30 giây, trút mực lại, đảo nhanh thêm 30 giây. Rắc tiêu, tắt bếp, ăn nóng.
Mẹo: Tổng thời gian mực trên bếp càng ngắn càng tốt, xào lâu mực sẽ dai.`,
  },
  "Mướp xào giá": {
    source: "https://www.dienmayxanh.com/vao-bep/2-cach-lam-muop-xao-gia-do-thom-ngon-don-gian-cho-bua-com-07113",
    recipe: `Gia vị: 1/2 thìa cà phê muối, 1 thìa cà phê nước mắm, 3 tép tỏi, 2 thìa canh dầu ăn, hành lá, rau răm nếu có.
Sơ chế: Mướp gọt vỏ, cắt vát miếng dày 1–1,5 cm, thái mỏng quá sẽ nhũn. Giá nhặt vỏ đậu, rửa sạch, để thật ráo.
Phi tỏi: Tỏi đập dập băm nhỏ, phi vàng với dầu.
Xào mướp: Bật lửa lớn, cho mướp vào đảo đều 2–3 phút. Không thêm nước và không đậy vung, vì mướp tự ra nước.
Cho giá: Khi mướp vừa trong thì cho giá vào, đảo nhanh 1 phút.
Hoàn thành: Cho muối, nước mắm, hành lá vào đảo thêm vài vòng, tắt bếp, trút ngay ra đĩa.`,
  },
  "Nem rán": {
    source: "https://vnexpress.net/doi-song-cooking-nem-ran-kieu-truyen-thong-mien-bac-4709469.html",
    recipe: `Gia vị: 1 thìa canh nước mắm, 1/2 thìa cà phê muối, 1 thìa cà phê hạt tiêu, 1 củ hành tây nhỏ hoặc 3 củ hành khô, hành lá, dầu ăn để rán. Chấm: nước mắm, đường, giấm, nước lọc tỷ lệ 1:1:1:5, tỏi ớt.
Ngâm đồ khô: Mộc nhĩ ngâm nước ấm 20 phút, cắt chân, băm nhỏ. Miến ngâm nước lạnh 10 phút cho hơi mềm, để ráo, cắt ngắn 2 cm. Miến mềm quá làm nem ỉu.
Chuẩn bị rau: Cà rốt nạo sợi nhỏ, hành thái nhỏ. Vắt hoặc thấm cho thật ráo nước.
Trộn nhân: Trộn thịt băm với mộc nhĩ, miến, cà rốt, hành, nước mắm, muối, tiêu. Sắp gói mới cho trứng vào, trộn nhẹ tay. Nếu nhân ướt thì chỉ dùng lòng đỏ.
Làm mềm bánh đa: Lau nhẹ bánh bằng khăn ẩm hoặc nước pha chút giấm, đợi vài giây cho mềm. Không nhúng nước.
Gói nem: Đặt 1 thìa canh đầy nhân ở mép dưới, vê thành thỏi dài 6–7 cm. Cuốn một vòng, gập hai bên vào rồi cuốn tiếp, vừa tay. Cuốn chặt quá nem sẽ nứt khi rán.
Rán lần một: Cho dầu ngập nửa chiếc nem, dầu nóng vừa thì xếp nem vào, mép gấp xuống dưới. Rán lửa vừa nhỏ 8–10 phút, trở đều cho vỏ se và nhân chín. Vớt ra để nguội.
Rán lần hai: Trước khi ăn, rán lại lửa lớn hơn 2–3 phút cho vàng giòn. Cắt đôi một chiếc xem, nhân hết hồng là chín. Để dựng nem trên rổ cho ráo dầu.
Hoàn thành: Pha nước chấm, cho tỏi ớt băm sau cùng. Ăn nóng với bún và rau sống.`,
  },
  "Ngao hấp sả": {
    source: "https://vnexpress.net/doi-song-cooking-ngao-hap-kieu-thai-4682675.html",
    recipe: `Gia vị: 1 nhánh gừng, 2 quả ớt, 4 lá chanh nếu có, 1/2 thìa cà phê muối. Chấm: muối tiêu chanh, hoặc nước mắm gừng ớt.
Ngâm ngao: Ngâm ngao trong nước pha 1 thìa canh muối mỗi lít với vài lát ớt, để chỗ tối yên tĩnh 1–2 giờ cho nhả cát. Cọ vỏ, rửa 3–4 lần.
Chọn lại: Bỏ những con vỏ vỡ hoặc mở sẵn mà gõ vào không khép lại, vì đó là ngao chết.
Chuẩn bị sả: Sả đập dập, cắt khúc 5 cm. Gừng thái lát, ớt cắt khúc.
Xếp nồi: Lót nửa số sả, gừng dưới đáy, cho ngao vào, rải nốt sả và ớt lên trên. Đổ nửa bát nước, không cần nhiều vì ngao tự ra nước.
Hấp: Đậy kín vung, đun lửa lớn 5–7 phút. Khi thấy hơi bốc mạnh thì xóc nồi hoặc đảo một lần cho chín đều.
Hoàn thành: Khoảng 80–90% ngao há miệng thì cho lá chanh vò nhẹ, tắt bếp, đậy vung thêm 1 phút. Bỏ con nào không mở. Ăn nóng, nước ngao rất ngọt, uống hoặc nấu canh đều được.`,
  },
  "Nộm đu đủ": {
    source: "https://vnexpress.net/doi-song-cooking-nom-du-du-bo-kho-4766069.html",
    recipe: `Gia vị: 2 thìa canh nước mắm, 2 thìa canh đường, 2 thìa canh nước cốt chanh, 1 thìa cà phê muối, 3 tép tỏi, 1–2 quả ớt, rau thơm (kinh giới, mùi, húng).
Bào đu đủ: Gọt vỏ, bổ đôi, bỏ hạt, nạo hoặc bào sợi. Ngâm vào nước đá có 1 thìa cà phê muối và chút chanh 15 phút cho hết nhựa và giòn. Vớt ra, vắt thật ráo.
Chuẩn bị cà rốt: Gọt vỏ, bào sợi, để ráo. Rau thơm rửa sạch, thái rối.
Rang lạc: Rang lạc với chảo khô, lửa nhỏ, đảo liên tục 8–10 phút cho vàng thơm. Để nguội, chà bỏ vỏ, giã dập.
Pha nước trộn: Khuấy nước mắm, đường, nước chanh cho tan hẳn, cho tỏi ớt băm. Nếm thấy chua ngọt mặn cân nhau.
Trộn lần một: Cho đu đủ và cà rốt vào âu, rưới nửa chỗ nước trộn, dùng đũa hoặc tay đeo găng xóc đều. Để 3 phút rồi chắt bỏ nước đọng.
Trộn lần hai: Rưới nốt nước trộn, cho nửa số lạc và rau thơm, trộn đều. Có bò khô, tai heo, tôm thì cho vào lúc này.
Hoàn thành: Bày ra đĩa, rắc nốt lạc và rau thơm. Ăn trong vòng 30 phút, để lâu nộm ra nước và mất giòn.`,
  },
  "Ốc xào sả ớt": {
    source: "https://vnexpress.net/oc-buou-xao-sa-ot-thom-lung-4396974.html",
    recipe: `Gia vị: 1 thìa canh rưỡi nước mắm, 1 thìa canh đường, 1 thìa canh tương ớt hoặc sa tế, 5 tép tỏi, 1 nhánh gừng, 5 lá chanh, 3 thìa canh dầu ăn.
Ngâm ốc: Ngâm ốc trong nước vo gạo với vài lát ớt 2–3 giờ cho nhả bùn. Cọ sạch vỏ, rửa nhiều lần. Bỏ con đã chết, có mùi hôi hoặc nắp thụt sâu không động đậy.
Luộc ốc: Cho ốc vào nồi với 1 cây sả đập dập, gừng và nước xâm xấp. Đun sôi rồi luộc thêm 7–10 phút cho ốc chín kỹ, nắp bong ra. Vớt ra để ráo.
Chuẩn bị: Có thể xào cả vỏ sau khi chặt đít ốc cho ngấm, hoặc khêu lấy thịt, bỏ phần ruột đen, rửa lại. Sả còn lại và ớt, tỏi băm nhỏ.
Phi sả ớt: Cho dầu, sả, tỏi vào chảo, lửa vừa, đảo 2–3 phút cho vàng thơm, thêm ớt.
Pha sốt: Khuấy nước mắm, đường, tương ớt với 3 thìa canh nước, đổ vào chảo, đun sôi cho hơi sánh.
Xào ốc: Cho ốc vào, lửa lớn, đảo đều 3–5 phút cho sốt bám và cạn bớt.
Hoàn thành: Rắc lá chanh thái sợi, đảo vài vòng rồi tắt bếp. Ăn nóng. Ốc nước ngọt phải chín kỹ, không ăn tái vì có thể có ký sinh trùng.`,
  },
  "Ớt chuông xào thịt": {
    source: "https://www.dienmayxanh.com/vao-bep/2-cach-lam-thit-lon-xao-ot-chuong-thanh-ngot-thom-ngon-don-15673",
    recipe: `Gia vị: 1 thìa canh dầu hào, 1 thìa canh nước mắm hoặc xì dầu, 1 thìa cà phê bột năng, 1/2 thìa cà phê đường, 1/3 thìa cà phê hạt tiêu, 4 tép tỏi, 3 thìa canh dầu ăn.
Ướp thịt: Thịt thái lát mỏng ngang thớ, trộn dầu hào, bột năng, tiêu, đường và nửa số tỏi băm, để 15 phút.
Chuẩn bị rau: Ớt chuông bổ đôi, bỏ hạt và màng trắng, thái miếng hoặc sợi 1,5 cm. Hành tây thái múi cau, tách rời.
Xào thịt: Đun nóng 2 thìa canh dầu, cho thịt vào dàn đều, lửa lớn, đảo 3–4 phút tới khi thịt trắng hẳn và hơi xém. Trút ra. Thịt lợn phải chín kỹ, không ăn tái.
Xào rau: Thêm dầu, phi nốt tỏi, cho hành tây vào 1 phút rồi cho ớt chuông, đảo lửa lớn 2 phút. Rau còn giòn, hơi xém cạnh là ngon.
Hoàn thành: Trút thịt lại, cho nước mắm và 2 thìa canh nước, đảo 1 phút cho quyện rồi tắt bếp. Rắc tiêu.`,
  },
  "Phở gà": {
    source: "https://vnexpress.net/cach-nau-pho-ga-ha-noi-don-gian-ngay-tai-nha-4298409.html",
    recipe: `Gia vị: 1 thìa canh muối, 2 thìa canh nước mắm, 1 thìa canh đường phèn, 1 củ gừng to, 5 củ hành khô, 1 củ hành tây, 1 thìa canh hạt mùi (hoặc 1 gói gia vị phở gà), lá chanh, rau mùi, chanh, ớt.
Sơ chế gà: Xát gà với muối và chanh, rửa sạch, để ráo.
Nướng gia vị: Nướng gừng, hành khô, hành tây cho xém thơm, cạo sạch lớp cháy. Rang hạt mùi 1 phút, cho vào túi lọc.
Luộc gà: Cho gà vào nồi, đổ khoảng 3–3,5 lít nước lạnh, thêm gừng, hành, hạt mùi, muối. Sôi thì hớt bọt, hạ lửa nhỏ cho nước lăn tăn, luộc 15–20 phút, tắt bếp ngâm 15 phút.
Thử chín và lọc thịt: Xiên chỗ dày nhất ở đùi, nước chảy ra trong là chín, còn hồng thì đun thêm. Vớt gà ngâm nước lạnh 5 phút, để nguội rồi lọc thịt, thái miếng cả da.
Ninh nước dùng: Cho xương gà vào nồi lại, đun nhỏ lửa, mở vung 45–60 phút, thỉnh thoảng hớt bọt và mỡ. Lọc lấy nước trong, nêm nước mắm và đường phèn. Nếm đậm hơn canh một chút.
Chần bánh: Nhúng bánh phở vào nước sôi khoảng 10 giây, vẩy ráo, cho vào bát.
Hoàn thành: Xếp thịt gà, hành lá thái nhỏ, đầu hành trần, rau mùi, lá chanh thái chỉ. Chan nước dùng sôi. Ăn với chanh, ớt, tiêu.`,
  },
  "Rau cải luộc": {
    source: "https://vnexpress.net/doi-song-cooking-luoc-rau-4474635.html",
    recipe: `Gia vị: 1 thìa cà phê muối. Chấm: nước mắm dầm trứng luộc, xì dầu ớt hoặc nước thịt kho.
Sơ chế: Nhặt lá già, tách từng bẹ, ngâm nước muối loãng 5–10 phút, rửa 2–3 lần cho hết đất. Để cọng và lá riêng.
Đun nước: Đun 2 lít nước với muối cho sôi thật mạnh. Nước ít hoặc chưa sôi già thì rau bị vàng.
Luộc: Cho cọng vào trước 1 phút, rồi cho lá, dùng đũa dìm ngập. Để lửa lớn nhất, mở vung, luộc thêm 1–2 phút.
Thử chín: Bấm cọng thấy mềm là vớt ngay. Muốn xanh lâu thì ngâm nước lạnh 1 phút rồi để ráo.
Hoàn thành: Bày ra đĩa, chấm nước mắm trứng. Nước luộc cải thêm vài lát gừng làm canh rất ấm bụng.`,
  },
  "Rau lang luộc": {
    source: "https://vnexpress.net/doi-song-cooking-luoc-rau-4474635.html",
    recipe: `Gia vị: 1 thìa cà phê muối. Chấm: nước mắm tỏi ớt chanh, kho quẹt hoặc tương.
Sơ chế: Ngắt lấy ngọn và lá non, tước vỏ xơ ở cọng già. Ngâm nước muối loãng 5 phút, rửa sạch.
Đun nước: Đun 2 lít nước với muối, đợi sôi thật mạnh.
Luộc: Thả rau vào, dìm ngập nước, lửa lớn, mở vung. Sôi lại thì luộc 1–2 phút, lật rau một lần.
Vớt rau: Rau mềm và xanh sẫm thì vớt ngay, giũ tơi cho bớt nóng. Để lâu trong nồi rau sẽ thâm và nhớt.
Hoàn thành: Bày ra đĩa, ăn nóng với nước mắm tỏi ớt hoặc kho quẹt.`,
  },
  "Rau muống luộc": {
    source: "https://vnexpress.net/doi-song-cooking-luoc-rau-muong-cuon-kieu-ha-noi-xua-4690738.html",
    recipe: `Gia vị: 1 thìa cà phê muối, 1 thìa cà phê dầu ăn. Chấm: 2 thìa canh nước mắm, 2 thìa canh đường, 2 thìa canh nước cốt chanh, 3 tép tỏi, 1 quả ớt.
Sơ chế: Nhặt bỏ lá già, cọng già, bẻ khúc dài một gang tay. Ngâm nước muối loãng 5 phút, rửa 2–3 lần, để ráo.
Đun nước: Đun 2–2,5 lít nước cho sôi mạnh, cho muối và dầu ăn vào để rau xanh bóng.
Luộc: Cho rau vào, dìm ngập nước, lửa lớn, mở vung suốt. Sau 1 phút lật rau, luộc tổng cộng 2–3 phút. Nhiều rau thì chia 2 lần.
Vớt rau: Cọng rau xanh đậm, bấm thấy mềm thì vớt ra, ngâm nhanh nước đá 1 phút nếu muốn xanh giòn, để ráo.
Làm nước chấm: Khuấy tan đường với nước chanh và nước mắm, cho tỏi ớt băm sau cùng.
Làm canh: Để nước luộc nguội bớt rồi vắt chanh (hoặc dầm sấu), nêm chút muối là có bát canh chua mát.`,
  },
  "Sườn nướng": {
    source: "https://vnexpress.net/cong-thuc-lam-suon-nuong-ngon-4461948.html",
    recipe: `Gia vị: 2 thìa canh mật ong, 2 thìa canh dầu hào, 2 thìa canh tương ớt, 1 thìa canh nước mắm, 1 thìa canh xì dầu, 1 thìa cà phê ngũ vị hương, 1 thìa cà phê hạt tiêu, 3 củ hành khô, 2 thìa canh dầu ăn.
Sơ chế sườn: Chặt sườn thành thanh dài khoảng 10 cm. Lột lớp màng trắng ở mặt sau. Chần nước sôi 2 phút, rửa sạch, thấm thật khô.
Làm sốt ướp: Sả, tỏi, hành khô băm thật nhỏ, trộn với tất cả gia vị trên. Để riêng 1/3 chỗ sốt trong bát sạch để phết khi nướng.
Ướp sườn: Xoa đều 2/3 sốt vào sườn, bọc kín, để tủ lạnh ít nhất 2 giờ, qua đêm càng ngon. Lấy ra ngoài 20 phút trước khi nướng.
Nướng lần một: Gạt bớt sả tỏi bám ngoài cho khỏi cháy, bọc sườn trong giấy bạc. Nướng lò hoặc nồi chiên không dầu 180–200°C trong 25–30 phút cho chín mềm.
Nướng lần hai: Mở giấy bạc, phết sốt để riêng lên cả hai mặt, nướng 200°C thêm 10–15 phút. Cứ 5 phút trở mặt và phết thêm một lần.
Thử chín: Cắt thử sát xương, thịt không còn hồng, dễ róc xương là chín.
Hoàn thành: Để nghỉ 5 phút rồi cắt. Ăn với cơm, dưa chuột, đồ chua.
Mẹo: Nướng than thì để lửa nhỏ, xa than, trở liên tục khoảng 25–30 phút. Sốt có mật ong rất dễ cháy.`,
  },
  "Sườn xào chua ngọt": {
    source: "https://vnexpress.net/suon-xao-chua-ngot-4311351.html",
    recipe: `Gia vị ướp: 1/2 thìa cà phê muối, 1/3 thìa cà phê hạt tiêu, 1 thìa canh nước mắm. Sốt: 2 thìa canh nước mắm, 3 thìa canh đường, 3 thìa canh giấm, 2 thìa canh tương cà, 1 thìa cà phê bột năng, 6 thìa canh nước. Thêm 5 tép tỏi, dầu ăn.
Sơ chế sườn: Chặt miếng 3–4 cm. Chần nước sôi 3 phút, rửa sạch, để thật ráo.
Ướp sườn: Trộn với gia vị ướp, để 20–30 phút.
Luộc mềm: Cho sườn vào nồi, đổ nước xâm xấp, đun nhỏ lửa 20–25 phút cho mềm rồi vớt ra, thấm khô. Giữ lại ít nước này để pha sốt.
Rán sườn: Đun nóng 4–5 thìa canh dầu, cho sườn vào rán lửa vừa 5–6 phút, trở cho vàng đều các mặt. Vớt ra, đổ bớt dầu.
Pha sốt: Khuấy tan các thứ trong phần sốt, nếm thử thấy chua ngọt rõ là được.
Xào sốt: Phi thơm tỏi băm, khuấy lại bát sốt rồi đổ vào chảo, đun 1–2 phút cho sánh.
Hoàn thành: Cho sườn vào đảo đều 3–4 phút tới khi sốt cạn, bám bóng quanh miếng sườn. Rắc hành lá, tắt bếp.`,
  },
  "Su su xào tỏi": {
    source: "https://www.dienmayxanh.com/vao-bep/tong-hop-8-cach-lam-su-su-xao-thom-ngon-hap-dan-de-lam-cho-08986",
    recipe: `Gia vị: 1/2 thìa cà phê muối, 1 thìa cà phê nước mắm, 1/4 thìa cà phê hạt tiêu, 2–3 thìa canh dầu ăn, hành lá.
Sơ chế: Gọt vỏ su su dưới vòi nước hoặc đeo găng, vì nhựa dính tay rất khó chịu. Bổ đôi, bỏ hạt, thái sợi to bằng que diêm hoặc miếng mỏng 3 mm.
Rửa nhựa: Ngâm nước muối loãng 5 phút, rửa lại, để thật ráo.
Phi tỏi: Tỏi băm nhỏ, phi 2/3 số tỏi với dầu cho vàng nhạt.
Xào: Cho su su vào, lửa lớn, đảo đều 4–6 phút. Nếu khô thì cho 1–2 thìa canh nước, không đậy vung lâu.
Hoàn thành: Su su trong ra mà cắn còn giòn thì nêm muối, nước mắm, cho nốt tỏi và hành lá, đảo 30 giây rồi tắt bếp. Rắc tiêu.`,
  },
  "Súp lơ luộc": {
    source: "https://hoanghamobile.com/tin-tuc/rau-luoc/",
    recipe: `Gia vị: 1 thìa cà phê muối. Chấm: nước mắm dầm trứng, muối vừng hoặc xì dầu ớt.
Sơ chế: Cắt súp lơ thành nhánh đều nhau, cuống to chẻ đôi. Ngâm nước muối loãng 10–15 phút cho sâu và bụi ra hết, rửa lại 2 lần.
Đun nước: Đun sôi 2 lít nước với muối. Vắt vài giọt chanh vào thì súp lơ trắng hơn.
Luộc: Cho súp lơ vào, cuống xuống dưới, để lửa vừa lớn, luộc 3–5 phút tính từ lúc sôi lại.
Thử chín: Xiên đũa vào cuống, vừa qua được mà không nát là vớt ngay.
Hoàn thành: Để ráo, không cần ngâm nước. Ăn nóng, chấm nước mắm trứng hoặc muối vừng.`,
  },
  "Thịt băm rim cà chua": {
    source: "https://fptshop.com.vn/tin-tuc/dien-may/thit-bam-sot-ca-chua-163988",
    recipe: `Gia vị: 1 thìa canh rưỡi nước mắm, 1 thìa cà phê đường, 1/3 thìa cà phê muối, 1/3 thìa cà phê hạt tiêu, 3 củ hành khô, 2 thìa canh dầu ăn, hành lá.
Ướp thịt: Trộn thịt băm với 1/2 thìa canh nước mắm, tiêu và nửa số hành băm, để 10–15 phút.
Chuẩn bị cà chua: Cà chua thái hạt lựu thật nhỏ, muốn mịn thì trần nước sôi, bóc vỏ trước.
Xào thịt: Phi thơm hành còn lại với dầu, cho thịt vào, dùng xẻng dằm và đảo cho tơi, xào lửa vừa lớn 4–5 phút tới khi thịt săn, hết hồng. Trút ra bát.
Nấu cà chua: Vẫn chảo đó, cho cà chua và muối vào xào 2 phút, thêm nửa bát nước, đậy nắp 3–4 phút cho nhừ rồi dầm nhuyễn.
Rim: Trút thịt lại, cho nước mắm và đường. Mở nắp, lửa nhỏ, rim 5–10 phút, thỉnh thoảng đảo, tới khi nước cạn sền sệt.
Hoàn thành: Nếm đậm vừa ăn với cơm, rắc hành lá, tắt bếp. Ăn không hết thì để ngăn mát 2–3 ngày.`,
  },
  "Thịt bò sốt vang": {
    source: "https://vnexpress.net/kheo-tay-voi-thit-bo-sot-vang-4311416.html",
    recipe: `Gia vị: 1 bát rượu vang đỏ (khoảng 200 ml), 1 gói gia vị bò kho hoặc sốt vang, 2 thìa canh nước mắm, 1 thìa cà phê muối, 1 thìa canh đường, 1/2 thìa cà phê hạt tiêu, 1 củ tỏi, 3 củ hành khô, 1 nhánh gừng, 1 thìa canh bột năng hoặc bột mì, 2 thìa canh dầu ăn hoặc bơ.
Sơ chế thịt: Chọn dẻ sườn, bắp hoặc nạm có gân. Rửa với gừng và chút rượu, cắt miếng vuông 3–4 cm.
Ướp thịt: Trộn thịt với gia vị bò kho, nước mắm, đường, tiêu, nửa số hành tỏi băm và 3 thìa canh rượu vang. Để ít nhất 1 giờ.
Chuẩn bị rau củ: Cà rốt gọt vỏ, cắt khúc 3 cm. Cà chua bóc vỏ, băm nhỏ.
Xào thịt: Phi thơm hành tỏi còn lại, cho cà chua vào xào 4–5 phút cho nhuyễn. Cho thịt vào, lửa lớn, đảo 5–7 phút cho săn.
Hầm: Đổ rượu vang còn lại, đun sôi 2–3 phút cho bay bớt cồn, thêm nước nóng ngập thịt 2–3 cm. Sôi thì hớt bọt, hạ lửa nhỏ, đậy hé vung 60–90 phút. Nồi áp suất thì 20–25 phút.
Cho cà rốt: Thịt gần mềm thì cho cà rốt vào nấu 15–20 phút.
Làm sánh: Khuấy bột năng với 3 thìa canh nước lạnh, vừa đổ từ từ vào nồi vừa khuấy, đun thêm 2 phút.
Hoàn thành: Nếm lại, rắc tiêu, rau mùi. Ăn với bánh mì nóng, cơm hoặc bún.`,
  },
  "Thịt kho tàu": {
    source: "https://vnexpress.net/thit-kho-tau-mon-an-dac-trung-tet-nam-bo-4421496.html",
    recipe: `Gia vị: 2–3 thìa canh đường, 4 thìa canh nước mắm, 1 thìa cà phê muối, 1/2 thìa cà phê hạt tiêu, 5 tép tỏi, 4 củ hành khô, 2 quả ớt, nửa quả chanh.
Sơ chế thịt: Cạo sạch bì, xát muối và chanh, rửa sạch. Cắt miếng vuông to 4–5 cm. Chần nước sôi 2 phút, rửa lại, để ráo.
Ướp thịt: Trộn thịt với đường trước, để 15 phút cho mỡ trong. Giã nhuyễn hành, tỏi, vắt lấy nước cốt (bã làm nước kho bị đục), cho vào thịt cùng nước mắm, muối. Để thêm 1 giờ.
Luộc trứng: Trứng vịt hoặc trứng gà luộc 10 phút, ngâm nước lạnh, bóc vỏ, châm vài lỗ bằng tăm.
Xào săn: Cho thịt vào nồi đáy dày, lửa vừa, đảo 5–7 phút cho săn và hơi vàng.
Đổ nước dừa: Đun sôi nước dừa cùng khoảng 500 ml nước lọc ở nồi khác, rồi đổ vào ngập thịt 2–3 cm.
Kho lần một: Sôi lại thì hớt sạch bọt, hạ lửa thật nhỏ, mở vung, kho 60 phút. Không đậy vung thì nước mới trong. Cạn thì thêm nước sôi hoặc nước dừa.
Kho với trứng: Cho trứng và ớt nguyên quả vào, kho thêm 30–40 phút tới khi thịt mềm, xiên đũa qua dễ, nước màu cánh gián.
Hoàn thành: Nếm lại cho mặn ngọt hài hoà. Ăn với cơm, dưa giá hoặc dưa cải chua.
Mẹo: Món này hôm sau hâm lại càng ngon. Để nguội rồi cất tủ lạnh, dùng trong 3–4 ngày, mỗi lần hâm phải đun sôi.`,
  },
  "Thịt luộc cà pháo": {
    source: "https://vnexpress.net/thit-luoc-cham-mam-tep-dua-com-ngay-he-4460275.html",
    recipe: `Gia vị: 1 thìa cà phê rưỡi muối, 2 củ hành khô, 1 nhánh gừng. Chấm: 2 thìa canh mắm tôm, 1 thìa canh đường, 1 quả chanh hoặc quất, ớt, 1 thìa canh dầu nóng (hoặc mắm tép chưng).
Sơ chế thịt: Cạo sạch bì, xát muối, rửa sạch. Cho vào nước sôi chần 2 phút, đổ nước đi, rửa lại để thịt trắng và nước trong.
Luộc thịt: Để nguyên miếng, cho vào nồi, đổ nước ngập, thêm hành khô, gừng đập dập và muối. Sôi thì hạ lửa nhỏ, đậy hé vung 20–25 phút, miếng dày thì 30 phút.
Thử chín: Xiên đũa vào giữa miếng thịt, nước chảy ra trong là chín, còn hồng thì luộc thêm 5 phút.
Ngâm thịt: Tắt bếp, ngâm thêm 10 phút cho mọng. Vớt ra nhúng nước lạnh 2 phút cho bì giòn và khỏi thâm.
Thái thịt: Để nguội bớt rồi thái ngang thớ thật mỏng, miếng nào cũng có bì, mỡ, nạc.
Pha mắm tôm: Cho đường, nước cốt chanh, ớt vào mắm tôm, đánh mạnh cho sủi bọt, rưới dầu nóng vào.
Hoàn thành: Cà pháo rửa qua nước, để ráo, nếu mặn thì ngâm nước 10 phút. Bày thịt với cà pháo, rau sống. Nước luộc nấu canh.`,
  },
  "Tôm hấp": {
    source: "https://vnexpress.net/doi-song-cooking-tom-hap-bia-4688440.html",
    recipe: `Gia vị: 1 nhánh gừng, nửa lon bia (hoặc nửa bát nước), 1/2 thìa cà phê muối, 1 quả ớt. Chấm: 2 thìa cà phê muối, 1 thìa cà phê tiêu, nước cốt chanh, ớt.
Sơ chế tôm: Cắt râu và phần nhọn ở đầu. Dùng tăm xiên vào đốt thứ hai ở lưng, kéo nhẹ rút chỉ đen ra. Rửa nước muối loãng, để ráo.
Chuẩn bị nồi: Sả đập dập, cắt khúc, gừng thái lát, ớt cắt đôi. Lót tất cả dưới đáy nồi, đổ bia vào.
Đun sôi: Đậy vung, đun lửa lớn cho bia sôi và dậy mùi sả.
Hấp tôm: Cho tôm vào, rắc muối, đậy kín, lửa lớn 4–6 phút tuỳ tôm to nhỏ. Sau 2–3 phút mở ra đảo một lần.
Thử chín: Tôm đỏ đều, cong hình chữ C, thịt trắng đục là vừa chín. Cong tròn khép kín là quá lửa, thịt sẽ khô.
Hoàn thành: Gắp ra đĩa ngay, không để trong nồi nóng. Vắt chanh vào muối tiêu, chấm ăn nóng.`,
  },
  "Tôm rang thịt": {
    source: "https://vnexpress.net/tom-rang-thit-ba-chi-4311474.html",
    recipe: `Gia vị: 2 thìa canh nước mắm, 1 thìa canh rưỡi đường, 1 thìa canh nước hàng, 1/3 thìa cà phê hạt tiêu, 3 củ hành khô, 3 tép tỏi, 1 thìa canh dầu ăn.
Sơ chế: Tôm cắt râu, chân, rút chỉ lưng, giữ vỏ cho thơm. Ba chỉ thái miếng mỏng nửa phân. Hành tỏi băm, hành lá cắt khúc.
Ướp: Ướp riêng tôm và thịt, mỗi thứ 1/2 thìa canh nước mắm và chút tiêu, để 15 phút.
Rang thịt: Cho dầu và thịt vào chảo, lửa vừa, đảo 6–8 phút cho ra mỡ và xém cạnh. Chắt bớt mỡ.
Rang tôm: Cho hành tỏi vào phi thơm, cho tôm vào đảo lửa lớn 2–3 phút tới khi đỏ đều.
Rim: Cho nước mắm còn lại, đường, nước hàng và 3 thìa canh nước. Hạ lửa vừa, đảo đều 5 phút cho cạn, nước bám keo quanh tôm thịt.
Hoàn thành: Cho hành lá, tiêu, đảo vài vòng rồi tắt bếp. Ăn với cơm nóng.`,
  },
  "Trứng cuộn cà rốt": {
    source: "https://www.dienmayxanh.com/vao-bep/cach-lam-trung-cuon-rau-cu-thom-ngon-bo-duong-cho-gia-dinh-08718",
    recipe: `Gia vị: 1/2 thìa cà phê muối (hoặc 1 thìa cà phê nước mắm), 1/4 thìa cà phê hạt tiêu, 2 thìa canh nước hoặc sữa tươi, hành lá, dầu ăn.
Chuẩn bị: Lấy khoảng 1/2 củ cà rốt, gọt vỏ, băm thật nhỏ, miếng to sẽ làm rách trứng. Hành lá thái nhỏ.
Đánh trứng: Đập trứng ra bát, cho cà rốt, hành, muối, tiêu, nước vào, đánh tan nhưng đừng để nhiều bọt.
Tráng lớp một: Chảo chống dính để lửa nhỏ, dùng giấy thấm dầu quét một lớp mỏng. Đổ 1/3 chỗ trứng, nghiêng cho dàn đều khắp chảo.
Cuộn: Khi mặt trứng gần đông mà còn hơi ướt, dùng xẻng và đũa cuộn từ một mép sang mép kia, cuộn nhỏ và chặt tay. Kéo cuộn trứng về đầu chảo.
Tráng tiếp: Quét thêm dầu vào phần chảo trống, đổ 1/3 trứng nữa, nhấc nhẹ cuộn cho trứng chảy xuống dưới. Gần đông thì cuộn tiếp. Làm lại với phần cuối.
Làm chín: Để lửa nhỏ, lăn cuộn trứng 1–2 phút, ấn nhẹ các mặt cho chín hẳn bên trong.
Hoàn thành: Gắp ra thớt, để nghỉ 3 phút rồi cắt khoanh 2 cm. Cắt lúc còn quá nóng thì cuộn bị bung.`,
  },
  "Trứng đúc thịt": {
    source: "https://vnexpress.net/doi-song-cooking-trung-duc-thit-4860439.html",
    recipe: `Gia vị: 1 thìa canh nước mắm, 1/3 thìa cà phê muối, 1/2 thìa cà phê hạt tiêu, 1 củ hành khô, 1 thìa canh nước, 3 thìa canh dầu ăn hoặc mỡ.
Chuẩn bị: Hành lá rửa sạch, vẩy ráo, thái nhỏ. Hành khô băm nhỏ.
Trộn thịt trước: Trộn thịt băm với nước mắm, tiêu, hành khô và 1 thìa canh nước cho tơi, để 5 phút. Làm vậy thịt không bị vón cục trong trứng.
Đánh trứng: Đập trứng vào bát thịt, thêm muối và hành lá, đánh mạnh 1–2 phút cho hoà đều và nổi bọt.
Rán mặt đầu: Đun nóng dầu lửa vừa, đổ trứng dày khoảng 1–1,5 cm. Hạ lửa nhỏ, đậy vung 5–6 phút tới khi mặt trên se lại, đáy vàng.
Lật trứng: Úp một chiếc đĩa to hơn lên chảo, lật ngược cả chảo cho trứng ra đĩa, rồi trượt trứng lại vào chảo.
Rán mặt sau: Mở vung, rán thêm 3–4 phút cho vàng. Cắt thử giữa miếng, thịt hết hồng là chín.
Hoàn thành: Gắp ra, cắt miếng vuông, ăn nóng với cơm, chấm nước mắm hoặc tương ớt.`,
  },
  "Vịt om sấu": {
    source: "https://vnexpress.net/doi-song-cooking-vit-om-sau-ha-noi-4751050.html",
    recipe: `Gia vị: 3 thìa canh nước mắm, 1 thìa cà phê muối, 1 thìa canh đường, 1/2 thìa cà phê hạt tiêu, 1 củ tỏi, 4 củ hành khô, 2 cây sả, 1 củ gừng, 3 thìa canh rượu trắng, mùi tàu, rau ngổ, ớt.
Khử mùi vịt: Cắt bỏ phao câu. Xát vịt với gừng giã, rượu và muối, để 10 phút rồi rửa thật sạch. Chặt miếng to vừa ăn, để ráo.
Ướp vịt: Ướp với 2 thìa canh nước mắm, tiêu, nửa số hành tỏi băm và sả băm trong 30 phút.
Sơ chế khoai sọ: Đeo găng khi gọt để khỏi ngứa. Hoặc luộc khoai 10 phút rồi bóc vỏ cho dễ. Củ to bổ đôi, ngâm nước muối loãng. Sấu cạo vỏ, rửa sạch.
Xào vịt: Phi thơm hành tỏi còn lại, cho vịt vào, lửa lớn, đảo 7–10 phút cho săn và ra bớt mỡ. Múc bỏ bớt mỡ.
Om vịt: Đổ nước ngập vịt 2–3 cm (nước dừa thì ngọt hơn), sôi thì hớt bọt. Cho sấu vào, hạ lửa nhỏ, đậy hé vung 25–30 phút.
Cho khoai: Vớt sấu ra bát để riêng. Cho khoai sọ vào nấu thêm 15–20 phút tới khi khoai bở, thịt vịt mềm.
Nêm chua: Dầm sấu, cho lại từng ít một, vừa cho vừa nếm tới khi chua vừa miệng. Nêm nước mắm, muối, đường.
Hoàn thành: Rắc mùi tàu, rau ngổ thái nhỏ, ớt, tắt bếp. Ăn với bún và rau muống chẻ, hoặc ăn với cơm.`,
  },
  "Xíu mại sốt cà chua": {
    source: "https://vnexpress.net/doi-song-cooking-cach-lam-thit-vien-sot-ca-chua-4874836.html",
    recipe: `Gia vị: 1 thìa canh rưỡi nước mắm, 1/2 thìa cà phê muối, 1/2 thìa cà phê hạt tiêu, 1 thìa canh đường, 1 thìa canh bột năng, 2 thìa canh tương cà, 4 tép tỏi, 3 thìa canh dầu ăn, hành lá, rau mùi.
Chuẩn bị hành tây: Băm nhỏ, bọc khăn vắt ráo nước, nếu không viên thịt sẽ bị nhão.
Trộn thịt: Trộn thịt băm với hành tây, 1/2 thìa canh nước mắm, muối, tiêu, 1 thìa cà phê đường, bột năng và 1 thìa canh dầu. Quết mạnh tay một chiều 3–5 phút cho dẻo, để tủ lạnh 20 phút.
Viên thịt: Thoa ít dầu vào tay, nặn viên tròn cỡ quả bóng bàn, xếp vào đĩa sâu lòng.
Hấp: Nước sôi mới cho đĩa thịt vào, hấp 12–15 phút. Giữ lại nước ngọt tiết ra trong đĩa để làm sốt.
Nấu sốt: Cà chua trần nước sôi, bóc vỏ, băm nhỏ. Phi thơm tỏi, cho cà chua vào xào 5 phút cho nhuyễn. Thêm tương cà, nước hấp thịt và nửa bát nước, nêm nước mắm và đường.
Sốt thịt: Thả viên thịt vào, lửa nhỏ 10 phút, thỉnh thoảng lăn cho ngấm. Cắt đôi một viên xem, bên trong hết hồng là chín.
Hoàn thành: Sốt sánh lại thì rắc hành lá, rau mùi, tiêu. Ăn với bánh mì hoặc cơm.`,
  },
  "Xôi gấc": {
    source: "https://vnexpress.net/doi-song-cooking-xoi-gac-4686519.html",
    recipe: `Gia vị: 1 thìa cà phê muối, 80–100 g đường, 2 thìa canh rượu trắng, 2 thìa canh mỡ gà hoặc dầu ăn (hoặc 4 thìa canh nước cốt dừa).
Ngâm gạo: Vo sạch gạo nếp, ngâm ngập nước 6–8 giờ hoặc qua đêm. Vớt ra rửa nhẹ, để thật ráo, xóc đều với muối.
Lấy ruột gấc: Bổ đôi quả gấc, nạo lấy ruột đỏ cả hạt vào bát. Cho rượu trắng vào, đeo găng bóp kỹ cho thịt gấc rời khỏi hạt. Rượu giúp màu đỏ tươi hơn.
Trộn gấc: Trộn gấc vào gạo, xóc nhẹ tới khi hạt gạo nào cũng đỏ. Để ngấm 1–2 giờ. Giữ vài hạt gấc để trang trí, còn lại bỏ ra.
Đồ lần một: Đun sôi nước trong chõ, nước không được chạm đáy xửng. Cho gạo vào, không nén, dùng đũa chọc vài lỗ cho thoát hơi. Đậy vung có lót khăn, lửa vừa lớn, đồ 30–35 phút. Giữa chừng xới một lần, lau nước đọng ở vung.
Trộn đường: Nếm hạt xôi thấy dẻo, gần chín thì xới ra mâm, trộn đường và mỡ gà cho đều. Cho đường sớm hơn hạt xôi sẽ bị cứng.
Đồ lần hai: Cho lại vào chõ, đồ thêm 10–15 phút cho xôi dẻo bóng.
Hoàn thành: Xới ra đĩa hoặc ép khuôn, ăn với giò chả hoặc ăn không.`,
  },
  "Xôi xéo": {
    source: "https://vnexpress.net/doi-song-cooking-xoi-xeo-ha-noi-4800338.html",
    recipe: `Gia vị: 1 thìa cà phê rưỡi muối, 1 thìa cà phê bột nghệ, 100 g hành khô, 6 thìa canh mỡ gà, mỡ lợn hoặc dầu ăn.
Ngâm gạo: Vo sạch gạo nếp, ngâm 6–8 giờ với nước hoà bột nghệ cho vàng đều. Vớt ra rửa nhẹ, để ráo, xóc với 1 thìa cà phê muối.
Ngâm đậu: Đậu xanh đã cà vỏ thì ngâm 2 giờ, đậu còn vỏ thì ngâm 4 giờ rồi đãi sạch vỏ. Để ráo, trộn 1/2 thìa cà phê muối.
Đồ xôi: Đun sôi nước trong chõ, cho gạo vào, chọc vài lỗ thoát hơi, đậy vung lót khăn, đồ 30–35 phút. Giữa chừng xới một lần và vẩy ít nước nếu hạt khô.
Đồ đậu: Hấp đậu riêng 25–30 phút tới khi bóp nhẹ là nát.
Làm nắm đậu: Giã hoặc xay đậu lúc còn nóng cho thật mịn, nắm thật chặt tay thành nắm tròn. Có chặt thì khi thái mới ra lát mỏng.
Phi hành: Hành khô thái mỏng, cho vào mỡ, phi lửa nhỏ, đảo đều. Hành vừa vàng nhạt thì vớt ngay vì còn sẫm thêm. Giữ lại mỡ hành.
Đồ lần hai: Trộn xôi với 2 thìa canh mỡ hành, đồ thêm 10 phút cho dẻo bóng.
Hoàn thành: Xới xôi ra bát, dùng dao thái đậu thành lát mỏng phủ lên trên, rưới mỡ hành, rắc hành phi. Ăn nóng với ruốc hoặc chả.`,
  },
};

// Hashes of the first, much shorter recipes: stored copies nobody edited are replaced (see store.js).
const BRIEF_RECIPES = new Set(('eb08b341 733ac166 e18b0d09 79abd816 1825702f cb52a98d 4fbca569 494e0d83 b906de9b 17fbadc3 9c5ecdac e961aae0 '
  + '11b38bb6 620232a7 1ebd8283 893c6145 bcc82882 c484869a 975eb029 aa8e4fb8 35aebc91 1367bdd 60094675 d8caa826 '
  + '9988339a d7cd4c0d 40ac47fb 3ffa9b19 c33bc593 86ffebf8 7aceafcf 626e43ef e7520159 e8adf725 ff9c5cf9 1e79438c '
  + 'bb8c060c 2a75a78 1363fe0d ed0e73d4 379e8676 481edd18 a1970814 7d446a78 6e067db8 9bfdca51 883c9de9 272bc475 '
  + '53e9d870 7579014d bbba7ceb 8a9d3a9a 2e13d994 4cc33242 783dbe65 25f32b70 c2889f4 6ee5247f 3b798745 11a93ab '
  + '2db9c2e3 76cf0ed1 fa8f0b3f ec352f96 538ff093 2c3f181b c8f8e87d 32b1dac1 7a9cd4ed b9fcdb0c 1a13050d dab5d192 '
  + '2d1db36d 760f9622 9f14abd7 7cea0082 1f286e42 62096424 d8e3f99a 8eaefa2f c5940c19 707f52f9 5cd2ca5 449e5591 '
  + '9b6cc2c8 c3dd4d1d 2ccfd830 3ba4c42a 32a5ccc9 6610d4d8 3962a46e ec4181ea f6bb482d af0be03c d5e368db 9e086d14').split(' '));
