var danhSachBaiHat = [
    {
        id: 1,
        ten: "ANH ZAI SAY",
        duongdananh: "anhzaisay.png",
        duongdanyoutube: "https://youtu.be/sewkR6_TsjQ?si=ymVG_xs09uIO5qPK"
    },
    {
        id: 2,
        ten: "BÃO BÃO HOÀNG ƠI",
        duongdananh: "baobaohoang.png",
        duongdanyoutube: "https://youtu.be/qVL98OyAj2M?si=rEytFm_1vjMYFlzE"
    },
    {
        id: 3,
        ten: "DỐT=CÚT",
        duongdananh: "ngu-dot.png",
        duongdanyoutube: "https://youtu.be/7hXvqrC393E?si=58YtEEz4tmaMjVbe"
    },
    {
        id: 4,
        ten: "ĐÙA VALORANT ƠI",
        duongdananh: "valorant.png",
        duongdanyoutube: "https://youtu.be/0oCbchJAPLA?si=rBr8aUQX5_REvqRB"
    }
];
function chonBai(id) {
    for (let i = 0; i < danhSachBaiHat.length; i++) {
        if (danhSachBaiHat[i].id == id) {
            document.getElementsByClassName("video")[0].src = danhSachBaiHat[i].duongdanyoutube;
        }
    }
}