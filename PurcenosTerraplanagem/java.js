document.addEventListener('DOMContentLoaded', () => {


    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.service-card, .about-text, .about-image, .equip-card, .contact-wrapper');
    hiddenElements.forEach(el => {
        el.classList.add('hidden');
        observer.observe(el);
    });



    const counters = document.querySelectorAll('.number');
    const speed = 200;

    const countObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;


                    const inc = target / speed;

                    if (count < target) {

                        counter.innerText = Math.ceil(count + inc);

                        setTimeout(updateCount, 1);
                    } else {
                        counter.innerText = target;
                    }
                };

                updateCount();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        countObserver.observe(counter);
    });

    /*email*/
    document.getElementById("formContato").addEventListener("submit", async function (e) {
        e.preventDefault(); // impede recarregar a página

        const dados = {
            nome: document.getElementById("nome").value,
            email: document.getElementById("email").value,
            telefone: document.getElementById("telefone").value,
            mensagem: document.getElementById("mensagem").value
        };

        try {
            const resposta = await fetch("http://localhost:3000/contato", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dados)
            });

            const resultado = await resposta.json();
            alert(resultado.mensagem);

        } catch (erro) {
            alert("Erro ao enviar mensagem.");
            console.error(erro);
        }
    });

    const cors = require("cors");
    app.use(cors());
    /*email*/


});
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");
const closeBtn = document.querySelector(".close");

const serviceTexts = {
    "Terraplanagem": "Executamos o nivelamento estratégico do solo, eliminando irregularidades e garantindo a base perfeita para qualquer construção. Utilizamos tecnologia de precisão para preparar o terreno de acordo com as especificações do projeto, evitando problemas futuros de drenagem ou estabilidade.",
    "Escavação": "Especialistas em escavações técnicas para fundações, baldrames, piscinas e subsolos. Contamos com frota moderna, incluindo retroescavadeiras e conchas específicas para cortes precisos, garantindo rapidez e segurança mesmo em terrenos de difícil acesso.",
    "Aterro e Desaterro": "Gerenciamos a movimentação de terra com foco no equilíbrio topográfico. Realizamos a compensação de solo, transporte de material e compactação profissional, assegurando que o nível final do terreno esteja exatamente onde sua obra precisa.",
    "Limpeza de Terrenos": "Preparação completa da área com remoção de vegetação, troncos e entulhos de obras anteriores. Deixamos o espaço totalmente limpo e organizado, pronto para receber as próximas etapas da construção civil com agilidade.",
    "Limpeza de Rios e Açudes": "Realizamos o desassoreamento e a limpeza profunda de rios, canais e açudes, removendo o acúmulo de sedimentos, vegetação excessiva e detritos que comprometem o fluxo e a capacidade de armazenamento. Com o uso de equipamentos como a Retroescavadeira Case 580M e conchas específicas, garantimos a recuperação do leito e a preservação das margens, sempre focando na eficiência hídrica e no cumprimento das normas ambientais para a sua propriedade ou município.",
    "Demolição": "Realizamos demolições controladas de estruturas residenciais ou comerciais. Nosso processo prioriza a segurança operacional e o descarte responsável de resíduos, seguindo todas as normas ambientais vigentes."
};

document.querySelectorAll(".service-card").forEach(card => {
    card.addEventListener("click", () => {
        const title = card.querySelector("h4").innerText;
        modalTitle.innerText = title;
        modalText.innerText = serviceTexts[title];
        modal.style.display = "flex";
    });
});

closeBtn.onclick = () => modal.style.display = "none";
window.onclick = e => {
    if (e.target === modal) modal.style.display = "none";
};

function toggleMenu() {
    document.getElementById("menu").classList.toggle("open");
}

/*Carrosséis Múltiplos*/
document.querySelectorAll(".carousel-container").forEach(container => {
    let slides = container.querySelectorAll(".slide");
    let indicatorsContainer = container.querySelector(".indicators");
    let current = 0;
    let autoSlideTimeout;

    if (!indicatorsContainer || slides.length === 0) return;

    /* Criar dots automaticamente */
    indicatorsContainer.innerHTML = '';
    slides.forEach((slide, index) => {
        let dot = document.createElement("span");
        dot.classList.add("dot");
        if (index === 0) dot.classList.add("active");

        dot.addEventListener("click", () => {
            showSlide(index);
        });

        indicatorsContainer.appendChild(dot);

        /* Configuração de Vídeos */
        let video = slide.querySelector("video");
        if (video) {
            video.loop = false; // Remover o loop para o evento 'ended' funcionar
            video.addEventListener("ended", nextSlide);
            if (index !== 0) {
                video.pause(); // Pausar vídeos que não estão ativos
            }
        }
    });

    let dots = container.querySelectorAll(".dot");

    function showSlide(index) {
        // Pausar vídeo atual antes de trocar
        let currentVideo = slides[current].querySelector("video");
        if (currentVideo) {
            currentVideo.pause();
            currentVideo.currentTime = 0;
        }

        slides[current].classList.remove("active");
        dots[current].classList.remove("active");

        current = index;

        slides[current].classList.add("active");
        dots[current].classList.add("active");

        // Dar play no novo vídeo, se houver
        let newVideo = slides[current].querySelector("video");
        if (newVideo) {
            newVideo.currentTime = 0;
            let playPromise = newVideo.play();
            if (playPromise !== undefined) {
                playPromise.catch(() => { });
            }
        }

        manageAutoSlide();
    }

    function nextSlide() {
        let next = (current + 1) % slides.length;
        showSlide(next);
    }

    function prevSlide() {
        let prev = (current - 1 + slides.length) % slides.length;
        showSlide(prev);
    }

    let rightBtn = container.querySelector(".right");
    let leftBtn = container.querySelector(".left");

    if (rightBtn) rightBtn.onclick = nextSlide;
    if (leftBtn) leftBtn.onclick = prevSlide;

    /* AUTO */
    function manageAutoSlide() {
        clearTimeout(autoSlideTimeout);
        let currentVideo = slides[current].querySelector("video");
        // Passa após 3 segundos apenas se não for vídeo (fotos, etc)
        if (!currentVideo) {
            autoSlideTimeout = setTimeout(nextSlide, 3000);
        }
    }

    // Inicialização do primeiro slide
    let firstVideo = slides[0].querySelector("video");
    if (firstVideo) {
        firstVideo.currentTime = 0;
        let playPromise = firstVideo.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => { });
        }
    }

    manageAutoSlide();
});
