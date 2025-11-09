
    const res = document.querySelector(".time");
setInterval(() => {
    let fifatime = new Date(2026, 5, 9).getTime();
    let curdate = Date.now();
    let diff = (fifatime - curdate);
    const day = Math.floor((diff) / (1000 * 60 * 60 * 24));
    const hour = Math.floor((diff) / (1000 * 60 * 60));
    const min = Math.floor((diff) / (1000 * 60));
    const sec = Math.floor((diff) / (1000));
    res.textContent = `${day}:Days / ${hour}:Hour / ${min}:Minutes / ${sec}:Seconds`;
}, 1000);


