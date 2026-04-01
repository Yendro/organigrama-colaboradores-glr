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

d3.csv(
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTDvYoHiVDnZKoNEifIR2cY43b7ftf-v4RRSHgdBbE8LXPoX8rKuMs3oi8bu_xuqrkL9YFPegxYzmTq/pub?gid=575959201&single=true&output=csv",
).then((data) => {
  chart = new d3.OrgChart()
    .nodeHeight((d) => 85 + 25)
    .nodeWidth((d) => 220 + 2)
    .childrenMargin((d) => 50)
    .compactMarginBetween((d) => 35)
    .compactMarginPair((d) => 30)
    .neighbourMargin((a, b) => 20)
    .nodeContent(function (d, i, arr, state) {
      // colores diferentes en cada nodo
      const colors = ["#FFFFFF"];
      const color = colors[d.depth % colors.length];
      const imageDiffVert = 25 + 2;
      // esto retorna las tarjetas y cómo se estilan
      return `
            <div
                style=
                    "width:${d.width}px;
                    height:${d.height}px;
                    padding-top:${imageDiffVert - 2}px;
                    padding-left:1px;
                    padding-right:1px"
            >
            <div
                style=
                    "font-family: 'Inter', sans-serif;background-color:${color};
                    margin-left:-1px;
                    width:${d.width - 2}px;
                    height:${d.height - imageDiffVert}px;
                    border-radius:10px;
                    border: 1px solid #E4E2E9
                "
            >
            <div
                style="
                    display: flex;
                    justify-content: flex-end;
                    margin-top: 5px;
                    margin-right: 8px;
                "
            >${d.data.office}</div>
            <div
              style="
                background-color:${color};
                margin-top:${-imageDiffVert - 20}px;
                margin-left:${15}px;
                border-radius:100px;
                width:50px;
                height:50px;"
            ></div>
            <div
                style="
                    margin-top:${-imageDiffVert - 20}px;
                ">
            <img
              src="${d.data.imageUrl}"
              style="
                margin-left:${20}px;
                border-radius:100px;
                width:40px;
                height:40px;"
            />
            </div>
            <div
              style="
                font-size: 15px;
                color: #08011e;
                margin-left: 20px;
                margin-top: 10px;
              "
            >
              ${d.data.name}
            </div>
            <div
              style="
                color: #716e7b;
                margin-left: 20px;
                margin-top: 3px;
                font-size: 10px;
              "
            >
              ${d.data.positionName}
            </div>
          </div>
        </div>
        `;
    })
    .container(".chart-container")
    .data(data)
    .render();
});
