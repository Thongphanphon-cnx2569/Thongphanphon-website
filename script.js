// เว็บไซต์ทองพันผล

document.addEventListener("DOMContentLoaded", () => {
    console.log("ยินดีต้อนรับสู่ ทองพันผล");

    const button = document.querySelector("button");

    if(button){
        button.addEventListener("click", () => {
            alert("ขอบคุณที่สนใจสินค้า 🌿🍓");
        });
    }
});
