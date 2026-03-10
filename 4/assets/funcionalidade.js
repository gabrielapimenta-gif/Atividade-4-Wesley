const filmes = {
    batman: {
        titulo: "The Batman",
        preco: "32,00",
        tipo: "2D / Dublado",
        salas: "Sala 01 e Sala 04",
        horarios: ["14:00", "17:30", "20:45"],
        img: "assets/filmes/batman.png"
    },
    IT: {
        titulo: "IT",
        preco: "35,00",
        tipo: "2D / Legendado",
        salas: "Sala 03",
        horarios: ["15:00", "18:00", "21:00"],
        img: "assets/filmes/it.png"
    },
    sinners: {
        titulo: "Sinners",
        preco: "25,00",
        tipo: "3D / Dublado",
        salas: "Sala 05",
        horarios: ["12:00", "15:00", "18:00"],
        img: "assets/filmes/sinners.png"
    }   
};

function verDetalhes(idFilme) {
    const filme = filmes[idFilme];
    
    document.getElementById('det-titulo').innerText = filme.titulo;
    document.getElementById('det-preco').innerText = filme.preco;
    document.getElementById('det-tipo').innerText = filme.tipo;
    document.getElementById('det-salas').innerText = filme.salas;
    document.getElementById('det-img').src = filme.img;
    
    const areaHorarios = document.getElementById('det-horarios');
    areaHorarios.innerHTML = filme.horarios.map(h => `<span>${h}</span>`).join('');

    document.getElementById('home-page').classList.add('hidden');
    document.getElementById('detalhes-page').classList.remove('hidden');
    window.scrollTo(0, 0);
}

function voltarHome() {
    document.getElementById('home-page').classList.remove('hidden');
    document.getElementById('detalhes-page').classList.add('hidden');
}