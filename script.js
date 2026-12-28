const badge = document.querySelector(".notif__count");
const button = document.querySelector(".notif__button");
const items = document.querySelectorAll(".notif__item");

function updateCount() {
    const unreadCount = document.querySelectorAll(".unread").length;
    badge.textContent = unreadCount;
    badge.hidden = unreadCount === 0;
}

button.addEventListener("click", () => {
    document.querySelectorAll(".unread").forEach((notif, index) => {
        notif.classList.remove("unread");
    });
    updateCount()
});

items.forEach((item) => {
    item.addEventListener("click", () => {
        item.classList.remove("unread");
        updateCount();
    })
});

updateCount();
