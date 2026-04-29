// Widget
let chart = null;

const toggleBtn = document.getElementById("menu-toggle");
const menu = document.getElementById("menu-actions");
toggleBtn.addEventListener("click", () => {
  menu.classList.toggle("menu-hidden");
});

function expandAll() {
  chart.expandAll().fit();
}

function collapseAll() {
  chart.collapseAll().fit();
}

function horizontalView() {
  chart.compact(false).render().fit();
}

function compactView() {
  chart.compact(true).render().fit();
}

function fitScreen() {
  chart.fit();
}

function exportCurrent() {
  chart.exportImg();
}

function exportFull() {
  chart.exportImg({ full: true });
}

function exportSvg() {
  chart.exportSvg();
}

function exportPdf() {
  downloadPdf(chart);
}

const CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTDvYoHiVDnZKoNEifIR2cY43b7ftf-v4RRSHgdBbE8LXPoX8rKuMs3oi8bu_xuqrkL9YFPegxYzmTq/pub?output=csv";

d3.csv(CSV_URL).then((data) => {
  chart = new d3.OrgChart()
    .compact(false)
    .nodeHeight((d) => 95 + 60)
    .nodeWidth((d) => 350 + 10)
    .childrenMargin((d) => 50)
    .compactMarginBetween((d) => 35)
    .compactMarginBetween((d) => 35)
    .compactMarginPair((d) => 30)
    .neighbourMargin((a, b) => 20)
    .buttonContent(({ node, state }) => {
      return `
        <div
          style="
            color: #FFFFFF;
            font-weight: bold;
            text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.5);
            border-radius: 3px;
            padding: 3px 5px;
            font-size: 10px;
            margin: auto auto;
            background-color: #fa8072;
            border: 2px solid #838383">
            <span style="font-size:9px">
            ${
              node.children
                ? `<i class="fas fa-angle-up"></i>`
                : `<i class="fas fa-angle-down"></i>`
            }</span> ${node.data._directSubordinates}
        </div>
      `;
    })
    .linkUpdate(function (d, i, arr) {
      d3.select(this)
        .attr("stroke", "#838383") // Cambia este hex por el color que prefieras
        .attr("stroke-width", 2); // Aumenta este número para mayor grosor (ej. 3, 4, 5)
    })
    // .linkUpdate(function (d, i, arr) {
    //   d3.select(this)
    //     .attr("stroke", (d) =>
    //       d.data._upToTheRootHighlighted ? "#14760D" : "#2CAAE5",
    //     )
    //     .attr("stroke-width", (d) => (d.data._upToTheRootHighlighted ? 15 : 1));

    //   if (d.data._upToTheRootHighlighted) {
    //     d3.select(this).raise();
    //   }
    // })
    .nodeContent(function (d, i, arr, state) {
      // colores diferentes en cada nodo
      const COLORES_TARJETAS = ["#FFFFFF"];
      const color = COLORES_TARJETAS[d.depth % COLORES_TARJETAS.length];

      const imageDiffVert = 25 + 2;

      // esto retorna las tarjetas y cómo se estilan
      return `
        <div
          style="
            width:${d.width}px;
            height:${d.height}px;
            padding-top:${imageDiffVert - 2}px;
            padding-left:1px;
            padding-right:1px;
          "
        >
          <div
            style="
              font-family: 'Inter', sans-serif;
              background-color: ${color};
              margin-left:-1px;
              width:${d.width - 2}px;
              height:${d.height - imageDiffVert}px;
              border-radius:10px;
              border: 3px solid #838383;
            "
          >
            <div
              style="
                display: flex;
                color: #FFFFFF;
                font-weight: bold;
                justify-content: flex-end;
                text-shadow: 2px 2px 2px rgba(0, 0, 0, 0.5);
                padding-top: 7px;
                padding-right: 15px;
                padding-bottom: 9px;
                border-radius: 7px 7px 0px 0px;
                background-color: #fa8072;
                border: 1px solid #fa8072;
              "
            >${d.data.sucursal}</div>
            <div
              style="
                background-color: #fa8072;
                margin-top:${-imageDiffVert - 26}px;
                margin-left:${15}px;
                border-radius: 100px;
                width:50px;
                height:50px;
              "
            ></div>
            <div
              style="
                  margin-top:${-imageDiffVert - 19}px;
                  margin-left:${1}px;
              "
            >
            <img
              src="${d.data.imageUrl}"
              style="
                margin-left:${20}px;
                border-radius:100px;
                width:40px;
                height:40px;
              "
            />
            </div>
            <div
              style="
                font-size: 15px;
                color: #08011e;
                font-weight: bold;
                text-shadow: 2px 2px 5px rgba(129, 129, 129, 0.5);
                margin-left: 20px;
                margin-top: 10px;
              "
            >
              ${d.data.nombre}
            </div>
            <div
              style="
                color: #716e7b;
                font-weight: bold;
                text-shadow: 1px 1px 4px rgba(145, 145, 145, 0.5);
                font-size: 13px;
                margin-left: 20px;
                margin-top: 3px;
              "
            >
              ${d.data.puesto}
            </div>
            <div
              style="
                color: #716e7b;
                font-weight: bold;
                text-shadow: 1px 1px 4px rgba(145, 145, 145, 0.5);
                font-size: 12px;
                display:flex;
                justify-content:space-between;
                margin-top: 20px;
                padding-left:20px;
                padding-right:20px;
              "
            >
              <div>${d.data.email}</div>
              <div>${d.data.empresa}</div>
            </div>
          </div>
        </div>
        `;
    })
    .container(".chart-container")
    .data(data)
    .render()
    .fit();
});
