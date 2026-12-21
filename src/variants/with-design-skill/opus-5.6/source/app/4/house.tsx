import type { ReactNode } from "react";
import type { RoomId } from "./rooms";
import styles from "./house.module.css";

/*
 * Fills come from per-room custom properties (see .room in the stylesheet), so
 * switching a light on is one attribute change and every object follows.
 *   w wall   f floor and trim   a pale   b strong   c second   d dark   e warm
 */
const w = { fill: "var(--w)" };
const f = { fill: "var(--f)" };
const a = { fill: "var(--a)" };
const b = { fill: "var(--b)" };
const c = { fill: "var(--c)" };
const d = { fill: "var(--d)" };
const e = { fill: "var(--e)" };

function line(color: string, width = 3) {
  return { stroke: `var(--${color})`, strokeWidth: width, fill: "none" };
}

/** A paper label tied to something in the room. */
function Tag({
  x,
  y,
  tilt = 0,
  children,
}: {
  x: number;
  y: number;
  tilt?: number;
  children: string;
}) {
  const width = children.length * 4.75 + 14;
  return (
    <g
      className={styles.tag}
      transform={`translate(${x} ${y}) rotate(${tilt})`}
    >
      <g className={styles.paper}>
        <path
          d={`M7 -9H${width}V9H7L0 3.5V-3.5z`}
          fill="#fff7e2"
          stroke="#1a1d57"
          strokeWidth=".8"
        />
        <circle cx="5.5" r="1.5" fill="#1a1d57" />
        <text x="10.5" y="3.6">
          {children}
        </text>
      </g>
    </g>
  );
}

function Room({
  id,
  lit,
  active,
  onPick,
  children,
}: {
  id: RoomId;
  lit: boolean;
  active: boolean;
  onPick: (id: RoomId) => void;
  children: ReactNode;
}) {
  return (
    <g
      className={styles.room}
      data-room={id}
      data-lit={lit || undefined}
      data-active={active || undefined}
      onClick={() => onPick(id)}
    >
      {children}
    </g>
  );
}

const shelves = [
  [9, 7, 11, 6, 8, 12, 7, 9, 6, 8],
  [7, 12, 8, 9, 6, 11, 7, 8, 13],
  [11, 6, 9, 8, 12, 7, 6, 10, 7, 6],
  [8, 9, 13, 7, 6, 9, 11, 8, 7],
];
const spines = [b, a, d, c, e, a, d, b, c, a];

function Books() {
  return shelves.map((row, r) => {
    let x = 152;
    const floor = 392 + r * 45;
    return (
      <g key={r}>
        {row.map((width, i) => {
          const height = 25 + ((width * 7 + r * 5 + i * 3) % 11);
          const book = (
            <rect
              key={i}
              x={x}
              y={floor - height}
              width={width - 1}
              height={height}
              style={spines[(i + r * 3) % spines.length]}
            />
          );
          x += width;
          return book;
        })}
        <rect x="148" y={floor} width="100" height="5" style={d} />
      </g>
    );
  });
}

export function House({
  lit,
  active,
  onPick,
}: {
  lit: ReadonlySet<RoomId>;
  active: RoomId | null;
  onPick: (id: RoomId) => void;
}) {
  const room = (id: RoomId) => ({
    id,
    lit: lit.has(id),
    active: active === id,
    onPick,
  });

  return (
    <>
      {/* Earth, garden, shell */}
      <path
        d="M18 802h964v96c0 70-46 122-120 122H138c-74 0-120-52-120-122z"
        className={styles.earth}
      />
      <path d="M-600 1010H1600V1700H-600z" className={styles.deep} />
      <g className={styles.stones}>
        <ellipse cx="66" cy="868" rx="16" ry="9" />
        <ellipse cx="92" cy="930" rx="11" ry="7" />
        <ellipse cx="930" cy="880" rx="19" ry="10" />
        <ellipse cx="905" cy="946" rx="12" ry="8" />
        <ellipse cx="300" cy="1004" rx="15" ry="6" />
        <ellipse cx="640" cy="1006" rx="20" ry="6" />
      </g>
      <path d="M12 794h976v12H12z" className={styles.grass} />
      <g className={styles.tree}>
        <path d="M58 794v-96h9v96z" />
        <circle cx="62" cy="650" r="46" />
        <circle cx="42" cy="690" r="30" />
        <circle cx="86" cy="688" r="26" />
      </g>
      <g className={styles.tree}>
        <path d="M928 794v-42h6v42zM914 730h34v24h-34z" />
      </g>
      <path
        d="M254 110h56v150h-56zM246 100h72v16h-72z"
        className={styles.shell}
      />
      <path d="M500 44 78 318h42v700H880V318h42z" className={styles.shell} />

      <Room {...room("attic")}>
        <path d="M500 78 146 308h708z" style={w} />
        <path d="M146 308 250 240.500h500L854 308z" style={f} opacity=".22" />
        <path d="M146 302h708v8H146z" style={f} />
        <path d="M500 78v24" style={line("d", 2)} />
        <circle cx="500" cy="108" r="7" style={e} />
        <path d="M500 112 400 302h200z" className={styles.beam} />
        <circle cx="500" cy="168" r="30" style={d} />
        <circle cx="500" cy="168" r="25" style={c} />
        <path d="M500 143v50M475 168h50" style={line("d", 3)} />
        {/* trunk */}
        <path d="M330 262c0-18 14-26 28-26h50c14 0 28 8 28 26z" style={b} />
        <path d="M330 262h106v40H330z" style={b} />
        <path
          d="M330 258h106v7H330zM350 236h9v66h-9zM407 236h9v66h-9z"
          style={d}
        />
        <path d="M377 254h12v16h-12z" style={e} />
        {/* guitar */}
        <g transform="rotate(14 478 300)">
          <path d="M474 206h8v52h-8zM471 196h14v14h-14z" style={d} />
          <path
            d="M478 250c12 0 15 8 13 16s10 10 10 20-10 16-23 16-23-6-23-16 12-12 10-20 1-16 13-16z"
            style={e}
          />
          <circle cx="478" cy="272" r="6" style={d} />
        </g>
        {/* boxes */}
        <path d="M556 256h64v46h-64z" style={a} />
        <path d="M582 256h12v46h-12z" style={c} />
        <path d="M566 222h48v34h-48z" style={e} />
        <path d="M566 222h48v7h-48z" style={d} opacity=".5" />
        <path d="M628 274h44v28h-44z" style={c} />
        <path d="M628 274h44v6h-44z" style={d} />
        <Tag x={338} y={228} tilt={-5}>
          Grandad’s plans for the shed
        </Tag>
        <Tag x={556} y={210} tilt={4}>
          French verbs, given up
        </Tag>
        <Tag x={606} y={264} tilt={-3}>
          band names, 2009
        </Tag>
      </Room>

      <Room {...room("study")}>
        <path d="M132 318h360v230H132z" style={w} />
        <path d="M132 540h360v8H132z" style={f} />
        <path d="M144 340h108v200H144z" style={f} />
        <path d="M148 344h100v192H148z" style={d} opacity=".55" />
        <Books />
        <path d="M288 350h76v58h-76z" style={d} />
        <path d="M293 355h66v48h-66z" style={a} />
        <path d="M293 403v-14l18-20 14 14 12-9 22 24v5z" style={c} />
        <circle cx="344" cy="367" r="6" style={e} />
        {/* desk, lamp and machine */}
        <path
          d="M290 474h168v9H290zM300 483h9v57h-9zM440 483h9v57h-9z"
          style={d}
        />
        <path d="M396 483h44v26h-44z" style={d} />
        <circle cx="418" cy="496" r="3" style={e} />
        <path
          d="M420 474h28v-4h-28zM433 470l-14-34 22-18"
          style={line("a", 3.5)}
        />
        <path d="m428 424 24-14 10 22-26 6z" style={e} />
        <path d="M436 438 380 540h112v-84l-30-24z" className={styles.beam} />
        <path d="M322 474h62l-6-24h-50z" style={a} />
        <path d="M332 450h42v-22h-42z" style={a} />
        <path d="M337 433h32v3h-32zM337 440h24v3h-24z" style={d} />
        <path d="M330 456h46v4h-46zM329 464h48v4h-48z" style={d} opacity=".6" />
        {/* chair */}
        <path
          d="M268 440h8v100h-8zM268 494h52v8h-52zM312 502h7v38h-7z"
          style={c}
        />
        <Tag x={300} y={420} tilt={-4}>
          Did we ever fix the boiler?
        </Tag>
        <Tag x={316} y={520} tilt={3}>
          Yes, 4 March. It was the valve.
        </Tag>
        <Tag x={186} y={446} tilt={-6}>
          p. 81, underlined
        </Tag>
      </Room>

      <Room {...room("bedroom")}>
        <path d="M508 318h360v230H508z" style={w} />
        <path d="M508 540h360v8H508z" style={f} />
        <path d="M546 346h86v96h-86z" style={d} />
        <path d="M551 351h76v86h-76z" style={c} />
        <circle cx="606" cy="376" r="13" style={e} />
        <path d="M589 351v86M551 394h76" style={line("d", 4)} />
        <path d="M538 340h20v114h-20zM620 340h20v114h-20z" style={b} />
        <path d="M530 336h118v6H530z" style={d} />
        {/* bed */}
        <path d="M836 432h12v108h-12zM628 478h10v62h-10z" style={d} />
        <path d="M636 502h204v24H636z" style={a} />
        <path
          d="M776 480c0-10 8-14 18-14h28c10 0 16 6 16 16v20h-62z"
          style={a}
        />
        <circle cx="800" cy="472" r="17" style={e} />
        <path
          d="M783 472c-2-16 8-25 20-25 13 0 21 9 19 20-8-8-20-10-28-7-4 2-7 6-11 12z"
          style={d}
        />
        <path d="M789 474c2 2 5 2 7 0" style={line("d", 1.6)} />
        <path
          d="M632 506c0-20 14-22 34-22 22 0 30-14 58-14 26 0 40 12 62 16v40H632z"
          style={b}
        />
        <path d="M632 516h154v10H632z" style={c} />
        {/* bedside */}
        <path d="M850 500h16v40h-16z" style={d} />
        <g className={styles.zed}>
          <path
            d="M764 442h9l-9 11h9M744 420h12l-12 14h12M720 392h15l-15 18h15"
            style={line("a", 3)}
          />
        </g>
      </Room>

      <Room {...room("kitchen")}>
        <path d="M132 564h360v230H132z" style={w} />
        <path d="M132 786h360v8H132z" style={f} />
        <path d="M240 700h172v14H240z" style={a} opacity=".6" />
        <path d="M156 582h60v62h-60z" style={a} />
        <path d="M161 587h50v52h-50z" style={c} />
        <path d="M186 587v52M161 613h50" style={line("a", 4)} />
        {/* stove */}
        <path d="M150 718h78v68h-78z" style={d} />
        <path d="M160 738h58v36h-58z" style={b} />
        <path d="M160 730h58" style={line("a", 3)} />
        <path d="M164 690h50v28h-50zM158 694h62v6h-62z" style={b} />
        <path d="M162 686h54v5h-54zM185 680h8v6h-8z" style={d} />
        <path
          d="M176 676c-6-6 6-10 0-17M190 676c-6-6 6-10 0-17M204 676c-6-6 6-10 0-17"
          style={line("a", 2.5)}
        />
        {/* counter */}
        <path d="M232 714h178v8H232z" style={d} />
        <path d="M236 722h170v64H236z" style={c} />
        <path d="M292 722h3v64h-3zM349 722h3v64h-3z" style={d} />
        <path
          d="M280 750h3v12h-3zM304 750h3v12h-3zM361 750h3v12h-3z"
          style={a}
        />
        <path d="M356 714v-22c0-9 14-9 14 0" style={line("a", 4)} />
        {/* shelves of jars */}
        <path d="M240 622h168v6H240zM240 676h168v6H240z" style={d} />
        <path
          d="M250 594h20v28h-20zM304 598h24v24h-24zM362 592h16v30h-16z"
          style={a}
        />
        <path
          d="M276 602h20v20h-20zM336 590h18v32h-18zM384 600h18v22h-18z"
          style={b}
        />
        <path
          d="M250 590h20v5h-20zM304 594h24v5h-24zM336 586h18v5h-18zM362 588h16v5h-16z"
          style={d}
        />
        <path
          d="M248 646h22v30h-22zM326 650h20v26h-20zM382 644h20v32h-20z"
          style={e}
        />
        <path
          d="M278 640h16v36h-16zM300 652h18v24h-18zM354 648h20v28h-20z"
          style={c}
        />
        <path
          d="M248 641h22v6h-22zM326 645h20v6h-20zM382 639h20v6h-20z"
          style={d}
        />
        {/* fridge */}
        <path d="M422 630h60v156h-60z" style={a} />
        <path d="M422 682h60" style={line("d", 2.5)} />
        <path d="M429 652h4v20h-4zM429 692h4v30h-4z" style={d} />
        <path d="M446 696h26v32h-26z" style={e} />
        <Tag x={172} y={668} tilt={-6}>
          Gran’s barley soup
        </Tag>
        <Tag x={262} y={640} tilt={3}>
          sourdough, attempt four
        </Tag>
        <Tag x={366} y={716} tilt={-4}>
          dinner for twelve, Fri
        </Tag>
      </Room>

      <Room {...room("hall")}>
        <path d="M508 564h360v230H508z" style={w} />
        <path d="M508 728h360v58H508z" style={c} opacity=".45" />
        <path d="M508 786h360v8H508z" style={f} />
        <path
          d="M508 564h14v28h18v28h18v28h18v28h18v28h18v28h18v27h18v27H508z"
          style={d}
        />
        <path
          d="M558 648v-59M594 704v-62M630 760v-64M541.600 564l92 136"
          style={line("a", 3.5)}
        />
        {/* door */}
        <path d="M764 622h82v164h-82z" style={d} />
        <path d="M770 628h70v158h-70z" style={b} />
        <path d="M778 638h54v44h-54z" style={e} />
        <path d="M805 638v44M778 660h54" style={line("b", 4)} />
        <path
          d="M778 694h24v78h-24zM808 694h24v78h-24z"
          style={d}
          opacity=".35"
        />
        <circle cx="778" cy="716" r="4" style={e} />
        {/* pendant */}
        <path d="M712 564v26" style={line("d", 2.5)} />
        <path d="m698 606 8-16h12l8 16z" style={e} />
        <path d="M698 606h28l60 180H638z" className={styles.beam} />
        {/* coats */}
        <path d="M660 628h84v6h-84z" style={d} />
        <path
          d="M676 634c-10 4-14 12-14 24l-2 46h34l-2-46c0-12-4-20-16-24z"
          style={b}
        />
        <path d="M676 640v64" style={line("d", 1.8)} />
        <path d="M720 634l-10 30h28l-8-30z" style={line("d", 2)} />
        <path d="M706 660h36v32h-36z" style={e} />
        {/* table with bowl */}
        <path
          d="M668 744h78v6h-78zM674 750h5v36h-5zM735 750h5v36h-5z"
          style={d}
        />
        <path d="M690 730h32c0 9-6 14-16 14s-16-5-16-14z" style={a} />
        {/* post on the mat */}
        <path d="M758 780h94v6h-94z" style={d} />
        <path d="m772 776 24-6 4 9-25 5zM802 772l26 2-1 10-26-2z" style={a} />
        <Tag x={648} y={686} tilt={-4}>
          ring the vet back
        </Tag>
        <Tag x={704} y={722} tilt={3}>
          spare key: Marta, no. 9
        </Tag>
        <Tag x={772} y={764} tilt={-5}>
          idea on bus!!
        </Tag>
      </Room>

      <Room {...room("cellar")}>
        <path d="M132 818h736v172H132z" style={w} />
        <g style={line("f", 2)} opacity=".35">
          <path d="M132 852h736M132 886h736M132 920h736M132 954h736" />
          <path d="M180 818v34M260 818v34M340 818v34M420 818v34M500 818v34M580 818v34M660 818v34M740 818v34M820 818v34M220 852v34M300 852v34M380 852v34M620 852v34M700 852v34M780 852v34M180 886v34M260 886v34M660 886v34M740 886v34M820 886v34M220 920v34M300 920v34M700 920v34M780 920v34" />
        </g>
        <path d="M132 982h736v8H132z" style={f} />
        {/* boiler */}
        <path d="M286 868c0-14 12-22 34-22s34 8 34 22v106h-68z" style={b} />
        <path d="M313 818h14v30h-14z" style={d} />
        <path d="M298 928h44v30h-44z" style={d} />
        <path d="M304 934h32v18h-32z" style={e} />
        <circle cx="320" cy="894" r="12" style={a} />
        <path d="m320 894 6-7" style={line("d", 2.5)} />
        <path d="M292 974h8v8h-8zM340 974h8v8h-8z" style={d} />
        {/* bulb */}
        <path d="M500 818v16" style={line("d", 2)} />
        <circle cx="500" cy="839" r="6" style={e} />
        <path d="M500 844 408 982h184z" className={styles.beam} />
        {/* strongroom door */}
        <path d="M446 858h108v124H446z" style={d} />
        <path d="M453 865h94v110h-94z" style={a} />
        <circle cx="500" cy="920" r="30" style={d} />
        <circle cx="500" cy="920" r="24" style={e} />
        <path
          d="M500 892v56M472 920h56M480 900l40 40M520 900l-40 40"
          style={line("d", 4)}
        />
        <circle cx="500" cy="920" r="8" style={d} />
        <path d="M441 876h12v16h-12zM441 948h12v16h-12z" style={b} />
        {/* bottles and crates */}
        <path d="M624 872h108v110H624z" style={d} />
        <g style={c}>
          <circle cx="646" cy="892" r="10" />
          <circle cx="678" cy="892" r="10" />
          <circle cx="710" cy="892" r="10" />
          <circle cx="646" cy="924" r="10" />
          <circle cx="710" cy="924" r="10" />
          <circle cx="678" cy="956" r="10" />
        </g>
        <g style={b}>
          <circle cx="678" cy="924" r="10" />
          <circle cx="646" cy="956" r="10" />
          <circle cx="710" cy="956" r="10" />
        </g>
        <path d="M160 936h76v46h-76z" style={e} />
        <path d="M160 950h76M160 966h76" style={line("d", 2)} />
        <path
          d="M772 868h8v114h-8zM820 868h8v114h-8zM776 884h48v6h-48zM776 910h48v6h-48zM776 936h48v6h-48zM776 962h48v6h-48z"
          style={d}
        />
        <Tag x={262} y={916} tilt={-5}>
          kick it, left side
        </Tag>
        <Tag x={512} y={892} tilt={4}>
          things I haven’t told anyone
        </Tag>
        <Tag x={600} y={966} tilt={-3}>
          passport number
        </Tag>
      </Room>
    </>
  );
}
