const message = `halloo aira sayangku cintaku, im sorry for today, but please give me a chance to explain okey??? so, aku foto sama si gby gby itu karnaa emang manten disuruh fotoo sebelahann, jadi aku mau gamau ya harus ngelakuinn karna terpaksa, terus itu kenapa ko mepet bgt? karna anak anak juga gamau di atur posisi nyaa, udah kacau bgtt tau, itu jugaa harus nge pas in kamera jugaa, nah kalo kelas nya gilang itu emang udaa diatur jadi rapii dan anaknya kan juga cuma dikitt, jadii mereka bisaa engga dempet dempet ann. Sorryyy if my potition looked too close to her... dann maaf jugaa kalo aku buat kamu jadi sakit hatii kalo yang jadi pengantin cewe nyaa bukan kamuu, dan sejujur jujur nya aku juga pengen nya kamu yang jadi pengantin cewee nyaa, but what can i do? we're not in the same class anymore raa:(`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    const nextBtn = document.getElementById("nextBtn");

    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.textContent += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      } else {
        // Setelah teks selesai diketik, tampilkan tombol "Next"
        nextBtn.style.display = "inline-block";
        nextBtn.style.opacity = 0;
        setTimeout(() => {
          nextBtn.style.transition = "opacity 1s";
          nextBtn.style.opacity = 1;
        }, 200);
      }
    }

    setTimeout(typeWriter, 300);
  }, 600);
}

// fungsi next slide (bisa diarahkan ke halaman lain)
function goNext() {
  // misal ke halaman berikutnya:
  window.location.href = "2.html";
}



