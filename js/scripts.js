const hours = [
    "8:00 - 9:00",
    "9:00 - 10:00",
    "10:00 - 11:00",
    "11:00 - 12:00",
    "12:00 - 13:00",
    "13:00 - 14:00",
    "14:00 - 15:00"
];

const schedule = [
    {
        day: "Lunes",
        rows: [
            [
                { text: "Sesión de Apertura", colspan: 1, rowspan: 1 },
                { text: "", colspan: 1, rowspan: 1 },
                { text: "Descanso", colspan: 1, rowspan: 1 },
                { text: "Charla Técnica A", colspan: 2, rowspan: 1 },
                null,
                { text: "Almuerzo", colspan: 1, rowspan: 2 },
                { text: "Taller Práctico", colspan: 1, rowspan: 1 }
            ],
            [
                { text: "Panel de Discusión", colspan: 1, rowspan: 1 },
                { text: "", colspan: 1, rowspan: 1 },
                { text: "Networking", colspan: 1, rowspan: 1 },
                { text: "Charla Técnica B", colspan: 2, rowspan: 1 },
                null,
                null,
                { text: "", colspan: 1, rowspan: 1 }
            ]
        ]
    },
    {
        day: "Martes",
        rows: [
            [
                { text: "Registro", colspan: 1, rowspan: 1 },
                { text: "Keynote", colspan: 1, rowspan: 1 },
                { text: "", colspan: 1, rowspan: 1 },
                { text: "Descanso", colspan: 1, rowspan: 1 },
                { text: "Charla Técnica C", colspan: 1, rowspan: 1 },
                { text: "", colspan: 1, rowspan: 1 },
                { text: "Mesa Redonda", colspan: 1, rowspan: 1 }
            ],
            [
                { text: "Taller Avanzado", colspan: 1, rowspan: 1 },
                { text: "", colspan: 1, rowspan: 1 },
                { text: "Networking", colspan: 1, rowspan: 2 },
                { text: "Charla Técnica D", colspan: 2, rowspan: 1 },
                null,
                { text: "Exhibición", colspan: 1, rowspan: 1 },
                { text: "", colspan: 1, rowspan: 1 }
            ],
            [
                { text: "Charla Técnica E", colspan: 1, rowspan: 1 },
                { text: "", colspan: 1, rowspan: 1 },
                null,
                { text: "", colspan: 1, rowspan: 1 },
                { text: "", colspan: 1, rowspan: 1 },
                { text: "", colspan: 1, rowspan: 1 },
                { text: "", colspan: 1, rowspan: 1 }
            ]
        ]
    },
    {
        day: "Miércoles",
        rows: [
            [
                { text: "", colspan: 1, rowspan: 1 },
                { text: "", colspan: 1, rowspan: 1 },
                { text: "Descanso", colspan: 1, rowspan: 1 },
                { text: "Charla Técnica F", colspan: 2, rowspan: 1 },
                null,
                { text: "Almuerzo", colspan: 1, rowspan: 2 },
                { text: "Conferencia de Cierre", colspan: 1, rowspan: 1 }
            ],
            [
                { text: "Desayuno de Negocios", colspan: 1, rowspan: 2 },
                { text: "", colspan: 1, rowspan: 1 },
                { text: "Panel de Discusión", colspan: 1, rowspan: 1 },
                { text: "Taller Final", colspan: 2, rowspan: 1 },
                null,
                null,
                { text: "Networking", colspan: 1, rowspan: 1 }
            ],
            [
                null,
                { text: "", colspan: 1, rowspan: 1 },
                { text: "Entrega de Premios", colspan: 1, rowspan: 1 },
                { text: "", colspan: 1, rowspan: 1 },
                { text: "", colspan: 1, rowspan: 1 },
                { text: "", colspan: 1, rowspan: 1 },
                { text: "", colspan: 1, rowspan: 1 }
            ]
        ]
    }
];

function buildEjercicio1() {
    var wrap = document.getElementById("ejercicio1-wrap");
    if (!wrap) return;

    var table = document.createElement("table");
    var thead = document.createElement("thead");

    var titleTr = document.createElement("tr");
    titleTr.className = "title-row";
    var titleTh = document.createElement("th");
    titleTh.colSpan = hours.length + 1;
    titleTh.textContent = "Horario del Evento (3 Días)";
    titleTr.appendChild(titleTh);
    thead.appendChild(titleTr);

    var headerTr = document.createElement("tr");
    headerTr.className = "header-row";
    var diaHeader = document.createElement("th");
    diaHeader.textContent = "Día";
    headerTr.appendChild(diaHeader);
    hours.forEach(function (h) {
        var th = document.createElement("th");
        th.textContent = h;
        headerTr.appendChild(th);
    });
    thead.appendChild(headerTr);
    table.appendChild(thead);

    var tbody = document.createElement("tbody");
    schedule.forEach(function (dayObj) {
        dayObj.rows.forEach(function (row, rowIndex) {
            var tr = document.createElement("tr");

            if (rowIndex === 0) {
                var dayTd = document.createElement("td");
                dayTd.className = "day-cell";
                dayTd.rowSpan = dayObj.rows.length;
                dayTd.textContent = dayObj.day;
                tr.appendChild(dayTd);
            }

            row.forEach(function (cell) {
                if (cell === null) return;
                var td = document.createElement("td");
                td.className = cell.text ? "event" : "empty";
                if (cell.colspan > 1) td.colSpan = cell.colspan;
                if (cell.rowspan > 1) td.rowSpan = cell.rowspan;
                td.textContent = cell.text;
                tr.appendChild(td);
            });

            tbody.appendChild(tr);
        });
    });

    table.appendChild(tbody);

    var appDiv = document.createElement("div");
    appDiv.id = "app";
    appDiv.appendChild(table);
    wrap.appendChild(appDiv);
}



var products = [
    {
        name: "Smartphone X",
        description: "El Smartphone X es un dispositivo de alta gama que ofrece lo último en tecnología móvil.",
        bullets: [
            "Procesador de última generación",
            "Pantalla OLED de 6.5 pulgadas",
            "Batería de larga duración"
        ],
        characteristics: [
            "Cámara de 108 MP",
            "Reconocimiento facial",
            "Resistencia al agua y al polvo"
        ],
        specs: [
            { label: "RAM", value: "8 GB" },
            { label: "Almacenamiento", value: "256 GB" },
            { label: "SO", value: "Android 11" }
        ]
    },
    {
        name: "Laptop Pro",
        description: "La Laptop Pro es perfecta para profesionales que necesitan un equipo potente y portátil.",
        bullets: [
            "Procesador Intel Core i7",
            "16 GB de RAM",
            "SSD de 512 GB"
        ],
        characteristics: [
            "Pantalla 4K UHD",
            "Teclado retroiluminado",
            "Batería de 10 horas"
        ],
        specs: [
            { label: "SSD", value: "512 GB" },
            { label: "Peso", value: "1.5 kg" },
            { label: "Duración de la batería", value: "10 horas" }
        ]
    },
    {
        name: "Tablet Z",
        description: "La Tablet Z es ideal para entretenimiento y productividad en movimiento.",
        bullets: [
            "Pantalla de 10 pulgadas",
            "4 GB de RAM",
            "Almacenamiento de 64 GB"
        ],
        characteristics: [
            "Compatible con stylus",
            "Batería de 12 horas",
            "Conectividad LTE"
        ],
        specs: [
            { label: "RAM", value: "4 GB" },
            { label: "Peso", value: "500 g" },
            { label: "Conectividad", value: "LTE, Wi-Fi" }
        ]
    }
];

function buildEjercicio2() {
    var wrap = document.getElementById("ejercicio2-wrap");
    if (!wrap) return;

    var table = document.createElement("table");
    var thead = document.createElement("thead");

    var titleTr = document.createElement("tr");
    titleTr.className = "title-row-2";
    var titleTh = document.createElement("th");
    titleTh.colSpan = 5;
    titleTh.textContent = "Productos y Especificaciones";
    titleTr.appendChild(titleTh);
    thead.appendChild(titleTr);

    var headerTr = document.createElement("tr");
    headerTr.className = "header-row-2";
    ["Producto", "Imagen", "Descripción", "Características", "Especificaciones"].forEach(function (h) {
        var th = document.createElement("th");
        th.textContent = h;
        headerTr.appendChild(th);
    });
    thead.appendChild(headerTr);
    table.appendChild(thead);

    var tbody = document.createElement("tbody");
    products.forEach(function (p) {
        var tr = document.createElement("tr");

        var nameTd = document.createElement("td");
        nameTd.className = "product-name";
        nameTd.textContent = p.name;
        tr.appendChild(nameTd);

        var imgTd = document.createElement("td");
        imgTd.className = "image-cell";
        var ph = document.createElement("span");
        ph.className = "img-placeholder";
        imgTd.appendChild(ph);
        tr.appendChild(imgTd);

        var descTd = document.createElement("td");
        descTd.className = "description-cell";
        var descP = document.createElement("p");
        descP.textContent = p.description;
        descTd.appendChild(descP);
        var ul = document.createElement("ul");
        p.bullets.forEach(function (b) {
            var li = document.createElement("li");
            li.textContent = b;
            ul.appendChild(li);
        });
        descTd.appendChild(ul);
        tr.appendChild(descTd);

        var charTd = document.createElement("td");
        charTd.className = "characteristics-cell";
        var ol = document.createElement("ol");
        p.characteristics.forEach(function (c) {
            var li = document.createElement("li");
            li.textContent = c;
            ol.appendChild(li);
        });
        charTd.appendChild(ol);
        tr.appendChild(charTd);

        var specsTd = document.createElement("td");
        specsTd.className = "specs-cell";
        p.specs.forEach(function (s) {
            var lbl = document.createElement("span");
            lbl.className = "spec-label";
            lbl.textContent = s.label;
            var val = document.createElement("span");
            val.className = "spec-value";
            val.textContent = s.value;
            specsTd.appendChild(lbl);
            specsTd.appendChild(val);
        });
        tr.appendChild(specsTd);

        tbody.appendChild(tr);
    });

    table.appendChild(tbody);

    var appDiv = document.createElement("div");
    appDiv.id = "app2";
    appDiv.appendChild(table);
    wrap.appendChild(appDiv);
}



var navLinks3 = ["Αρχική", "Προκήρυξη", "Πληροφορίες", "Συμμετοχή", "Εγγραφή", "Εκδρομή"];

var leftTexts = [
    "Πιο κάνεις άτομο γλιτώσει μα, αν που μέσης είχαμε παράγοντες. Ας όχι αφού νιρβάνα. Δε πιο λιγότερο μεταγλωττιστή, όταν αφήσεις διάσιμο τη πώς. Νέο οι επενδυτής συνεντεύξη. Στη βούλευε εφαρμογή ιδιαίτερα τι, ώρα καθώς πετούν οι. Από δε σπίτι πιθανότητες, φίλος σκέφτεις, προσπάθεια πω μη.",
    "Σας πω δείξει εφαρμογή, τότε αποτελέσει ως κλπ. Ας αλγόριθμού προβληματική ναι. Τη μάθε ανακλώψεις δημιουργήσεις και, τη έξι πουλάς νόμιζες παρατρούμενη. Μιας εκτελέση στο θα. Εγώ μα δουλεύει χρησιμοποιώντας, τη μια χαρού κόψεις ηγαίου.",
    "Τι έξι θέμα πελάτες επιτυχία. Όρο πόρτες εντολές ώς, πιάνει"
];

var centerCaption = "Λέει ωραίο αναφορά ανά πω, νέες επενδυτής διακόψουμε εγώ ώς, ως τον δουλεύουν εργαστασίου. Δε νέου γιαυτό κακόεφους σας.";

function makePlaceholder(cls) {
    var div = document.createElement("div");
    div.className = cls;
    return div;
}

function buildEjercicio3() {
    var root = document.getElementById("root3");
    if (!root) return;

    /* Navbar */
    var navbar = document.createElement("div");
    navbar.id = "navbar";

    var ul = document.createElement("ul");
    ul.id = "nav-links";
    navLinks3.forEach(function (label, i) {
        var li = document.createElement("li");
        if (i === 0) {
            var a = document.createElement("a");
            a.href = "../index.html";
            a.textContent = label;
            li.appendChild(a);
        } else {
            li.textContent = label;
        }
        ul.appendChild(li);
    });
    navbar.appendChild(ul);

    var search = document.createElement("div");
    search.id = "search-box";
    search.innerHTML = "&#128269; search";
    navbar.appendChild(search);
    root.appendChild(navbar);

    /* Layout principal */
    var main = document.createElement("div");
    main.id = "main-layout";

    /* Columna izquierda */
    var leftCol = document.createElement("div");
    leftCol.id = "left-col";
    var groupLabel = document.createElement("div");
    groupLabel.className = "group-label";
    groupLabel.textContent = "Group Name";
    leftCol.appendChild(groupLabel);
    leftCol.appendChild(makePlaceholder("big-image-placeholder"));
    var leftTextDiv = document.createElement("div");
    leftTextDiv.className = "left-text";
    leftTexts.forEach(function (t) {
        var p = document.createElement("p");
        p.textContent = t;
        leftTextDiv.appendChild(p);
    });
    leftCol.appendChild(leftTextDiv);
    main.appendChild(leftCol);

    /* Columna central */
    var centerCol = document.createElement("div");
    centerCol.id = "center-col";

    var topRow = document.createElement("div");
    topRow.className = "center-top-row";
    topRow.appendChild(makePlaceholder("small-placeholder"));
    topRow.appendChild(makePlaceholder("small-placeholder"));
    centerCol.appendChild(topRow);

    centerCol.appendChild(makePlaceholder("center-main-placeholder"));

    var caption = document.createElement("div");
    caption.className = "center-caption";
    caption.textContent = centerCaption;
    centerCol.appendChild(caption);

    var bottomRow = document.createElement("div");
    bottomRow.className = "center-bottom-row";
    bottomRow.appendChild(makePlaceholder("bottom-small-placeholder"));
    bottomRow.appendChild(makePlaceholder("bottom-small-placeholder"));
    centerCol.appendChild(bottomRow);

    main.appendChild(centerCol);

    /* Columna derecha */
    var rightCol = document.createElement("div");
    rightCol.id = "right-col";
    for (var i = 0; i < 5; i++) {
        rightCol.appendChild(makePlaceholder("right-placeholder"));
    }
    main.appendChild(rightCol);

    root.appendChild(main);

    /* Footer */
    var footer = document.createElement("div");
    footer.id = "page-footer";
    root.appendChild(footer);
}


buildEjercicio1();
buildEjercicio2();
buildEjercicio3();;