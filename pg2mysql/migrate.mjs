import { config } from 'dotenv';
import { readFile } from 'fs/promises';
import mysql from 'mysql2/promise';
import { join } from 'path';

// Load environment variables from .env file
config();

// MySQL connection configuration from environment variables
const MYSQL_CONFIG = {
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || 'password',
    host: process.env.MYSQL_HOST || 'localhost',
    database: process.env.MYSQL_DATABASE || 'thai_game',
};


// Define the path to the PostgreSQL dump file
const POSTGRES_DUMP_PATH = join(process.cwd(), '/config/workspace/vm/js/thaiapps/learnthai/pg2mysql/postgres_dump.sql');

// Read the dump content from the file, or use the embedded content
let POSTGRES_DUMP_CONTENT;
try {
    POSTGRES_DUMP_CONTENT = await readFile(POSTGRES_DUMP_PATH, 'utf8');
    console.log(`Successfully read PostgreSQL dump from ${POSTGRES_DUMP_PATH}`);
} catch (err) {
    console.error(`Error reading PostgreSQL dump file: ${err.message}`);
    // Fallback to embedded content if file reading fails
    POSTGRES_DUMP_CONTENT = `
 --
-- PostgreSQL database dump
--

-- Dumped from database version 17.4 (Debian 17.4-1.pgdg120+2)
-- Dumped by pg_dump version 17.2

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: thai; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA thai;


ALTER SCHEMA thai OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: Example; Type: TABLE; Schema: thai; Owner: postgres
--

CREATE TABLE thai."Example" (
    id integer NOT NULL,
    item_id integer NOT NULL,
    thai text NOT NULL,
    translation text NOT NULL,
    emoji text,
    "audioUrl" text,
    tone text
);


ALTER TABLE thai."Example" OWNER TO postgres;

--
-- Name: Example_id_seq; Type: SEQUENCE; Schema: thai; Owner: postgres
--

CREATE SEQUENCE thai."Example_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE thai."Example_id_seq" OWNER TO postgres;

--
-- Name: Example_id_seq; Type: SEQUENCE OWNED BY; Schema: thai; Owner: postgres
--

ALTER SEQUENCE thai."Example_id_seq" OWNED BY thai."Example".id;


--
-- Name: Item; Type: TABLE; Schema: thai; Owner: postgres
--

CREATE TABLE thai."Item" (
    id integer NOT NULL,
    set_id integer NOT NULL,
    symbol text NOT NULL,
    pronunciation text NOT NULL,
    meaning text NOT NULL,
    mnemonic text NOT NULL,
    emoji text,
    ipa text NOT NULL,
    audiourl text,
    tone text NOT NULL,
    consonantclass text,
    vowellength text,
    frequency integer,
    tags text[],
    "syllableType" text
);


ALTER TABLE thai."Item" OWNER TO postgres;

--
-- Name: Item_id_seq; Type: SEQUENCE; Schema: thai; Owner: postgres
--

CREATE SEQUENCE thai."Item_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE thai."Item_id_seq" OWNER TO postgres;

--
-- Name: Item_id_seq; Type: SEQUENCE OWNED BY; Schema: thai; Owner: postgres
--

ALTER SEQUENCE thai."Item_id_seq" OWNED BY thai."Item".id;


--
-- Name: Progress; Type: TABLE; Schema: thai; Owner: postgres
--

CREATE TABLE thai."Progress" (
    id integer NOT NULL,
    user_id integer NOT NULL,
    item_id integer NOT NULL,
    completed boolean DEFAULT false NOT NULL,
    tone text
);


ALTER TABLE thai."Progress" OWNER TO postgres;

--
-- Name: Progress_id_seq; Type: SEQUENCE; Schema: thai; Owner: postgres
--

CREATE SEQUENCE thai."Progress_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE thai."Progress_id_seq" OWNER TO postgres;

--
-- Name: Progress_id_seq; Type: SEQUENCE OWNED BY; Schema: thai; Owner: postgres
--

ALTER SEQUENCE thai."Progress_id_seq" OWNED BY thai."Progress".id;


--
-- Name: QuizAnswer; Type: TABLE; Schema: thai; Owner: postgres
--

CREATE TABLE thai."QuizAnswer" (
    id integer NOT NULL,
    quiz_session_id integer NOT NULL,
    item_id integer NOT NULL,
    "selectedTone" text NOT NULL,
    "isCorrect" boolean DEFAULT false NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE thai."QuizAnswer" OWNER TO postgres;

--
-- Name: QuizAnswer_id_seq; Type: SEQUENCE; Schema: thai; Owner: postgres
--

CREATE SEQUENCE thai."QuizAnswer_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE thai."QuizAnswer_id_seq" OWNER TO postgres;

--
-- Name: QuizAnswer_id_seq; Type: SEQUENCE OWNED BY; Schema: thai; Owner: postgres
--

ALTER SEQUENCE thai."QuizAnswer_id_seq" OWNED BY thai."QuizAnswer".id;


--
-- Name: QuizSession; Type: TABLE; Schema: thai; Owner: postgres
--

CREATE TABLE thai."QuizSession" (
    id integer NOT NULL,
    user_id integer NOT NULL,
    score integer DEFAULT 0 NOT NULL,
    total integer DEFAULT 0 NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE thai."QuizSession" OWNER TO postgres;

--
-- Name: QuizSession_id_seq; Type: SEQUENCE; Schema: thai; Owner: postgres
--

CREATE SEQUENCE thai."QuizSession_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE thai."QuizSession_id_seq" OWNER TO postgres;

--
-- Name: QuizSession_id_seq; Type: SEQUENCE OWNED BY; Schema: thai; Owner: postgres
--

ALTER SEQUENCE thai."QuizSession_id_seq" OWNED BY thai."QuizSession".id;


--
-- Name: Set; Type: TABLE; Schema: thai; Owner: postgres
--

CREATE TABLE thai."Set" (
    id integer NOT NULL,
    label text NOT NULL,
    category text,
    description text,
    difficulty integer,
    "toneFocus" text[]
);


ALTER TABLE thai."Set" OWNER TO postgres;

--
-- Name: Set_id_seq; Type: SEQUENCE; Schema: thai; Owner: postgres
--

CREATE SEQUENCE thai."Set_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE thai."Set_id_seq" OWNER TO postgres;

--
-- Name: Set_id_seq; Type: SEQUENCE OWNED BY; Schema: thai; Owner: postgres
--

ALTER SEQUENCE thai."Set_id_seq" OWNED BY thai."Set".id;


--
-- Name: User; Type: TABLE; Schema: thai; Owner: postgres
--

CREATE TABLE thai."User" (
    id integer NOT NULL,
    username text NOT NULL,
    email text
);


ALTER TABLE thai."User" OWNER TO postgres;

--
-- Name: User_id_seq; Type: SEQUENCE; Schema: thai; Owner: postgres
--

CREATE SEQUENCE thai."User_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE thai."User_id_seq" OWNER TO postgres;

--
-- Name: User_id_seq; Type: SEQUENCE OWNED BY; Schema: thai; Owner: postgres
--

ALTER SEQUENCE thai."User_id_seq" OWNED BY thai."User".id;


--
-- Name: _prisma_migrations; Type: TABLE; Schema: thai; Owner: postgres
--

CREATE TABLE thai._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE thai._prisma_migrations OWNER TO postgres;

--
-- Name: Example id; Type: DEFAULT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."Example" ALTER COLUMN id SET DEFAULT nextval('thai."Example_id_seq"'::regclass);


--
-- Name: Item id; Type: DEFAULT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."Item" ALTER COLUMN id SET DEFAULT nextval('thai."Item_id_seq"'::regclass);


--
-- Name: Progress id; Type: DEFAULT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."Progress" ALTER COLUMN id SET DEFAULT nextval('thai."Progress_id_seq"'::regclass);


--
-- Name: QuizAnswer id; Type: DEFAULT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."QuizAnswer" ALTER COLUMN id SET DEFAULT nextval('thai."QuizAnswer_id_seq"'::regclass);


--
-- Name: QuizSession id; Type: DEFAULT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."QuizSession" ALTER COLUMN id SET DEFAULT nextval('thai."QuizSession_id_seq"'::regclass);


--
-- Name: Set id; Type: DEFAULT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."Set" ALTER COLUMN id SET DEFAULT nextval('thai."Set_id_seq"'::regclass);


--
-- Name: User id; Type: DEFAULT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."User" ALTER COLUMN id SET DEFAULT nextval('thai."User_id_seq"'::regclass);


--
-- Data for Name: Example; Type: TABLE DATA; Schema: thai; Owner: postgres
--

COPY thai."Example" (id, item_id, thai, translation, emoji, "audioUrl", tone) FROM stdin;
1	1	เสีย	to lose	😔	https://example.com/audio/example_1.mp3	\N
2	1	เดี๋ยว	a moment	⏳	https://example.com/audio/example_2.mp3	\N
3	1	เกลี้ยง	clean	🧹	https://example.com/audio/example_3.mp3	\N
4	2	หัว	head	👤	https://example.com/audio/example_4.mp3	\N
5	2	ตัว	body	🧍	https://example.com/audio/example_5.mp3	\N
6	2	มัว	blurry	🌫️	https://example.com/audio/example_6.mp3	\N
7	3	ไม้	wood	🌳	https://example.com/audio/example_7.mp3	\N
8	3	ใน	in	📍	https://example.com/audio/example_8.mp3	\N
9	3	ใบ	leaf	🍃	https://example.com/audio/example_9.mp3	\N
10	4	เบา	light (weight)	🏋️	https://example.com/audio/example_10.mp3	\N
11	4	เรา	we	👥	https://example.com/audio/example_11.mp3	\N
12	4	เขา	he/she	🙍	https://example.com/audio/example_12.mp3	\N
13	5	เลือด	blood	🩸	https://example.com/audio/example_13.mp3	\N
14	5	เพื่อน	friend	🤝	https://example.com/audio/example_14.mp3	\N
15	5	เสือ	tiger	🐅	https://example.com/audio/example_15.mp3	\N
16	6	เผย	to reveal	🔍	https://example.com/audio/example_16.mp3	\N
17	6	เลย	straight	➡️	https://example.com/audio/example_17.mp3	\N
18	6	เกย	to strand	⚓	https://example.com/audio/example_18.mp3	\N
19	7	ดอย	mountain	⛰️	https://example.com/audio/example_19.mp3	\N
20	7	น้อย	little	👶	https://example.com/audio/example_20.mp3	\N
21	7	คอย	to wait	⏰	https://example.com/audio/example_21.mp3	\N
22	8	ช่วย	to help	🤝	https://example.com/audio/example_22.mp3	\N
23	8	ลวย	to float	🛶	https://example.com/audio/example_23.mp3	\N
24	8	ควย	penis (slang)	🙈	https://example.com/audio/example_24.mp3	\N
25	9	เสือก	to meddle	🤷	https://example.com/audio/example_25.mp3	\N
26	9	เบือก	to choose	🤔	https://example.com/audio/example_26.mp3	\N
27	9	เลือก	to select	✅	https://example.com/audio/example_27.mp3	\N
28	10	ตัวะ	body (short)	🧍	https://example.com/audio/example_28.mp3	\N
29	10	มัวะ	blurry (short)	🌫️	https://example.com/audio/example_29.mp3	\N
30	10	ขั้วะ	pole (short)	⚡	https://example.com/audio/example_30.mp3	\N
31	11	เถอะ	let’s	🤗	https://example.com/audio/example_31.mp3	\N
32	11	เกอะ	awkward	😬	https://example.com/audio/example_32.mp3	\N
33	11	เผอะ	wide open	😮	https://example.com/audio/example_33.mp3	\N
34	12	แพะ	goat	🐐	https://example.com/audio/example_34.mp3	\N
35	12	แซะ	to pry	🛠️	https://example.com/audio/example_35.mp3	\N
36	12	แดะ	to nibble	🍽️	https://example.com/audio/example_36.mp3	\N
37	13	กะ	to estimate	🤔	https://example.com/audio/example_37.mp3	\N
38	13	ขะ	to scrape	🧹	https://example.com/audio/example_38.mp3	\N
39	13	มะ	lime	🍋	https://example.com/audio/example_39.mp3	\N
40	14	พา	to lead	🚶	https://example.com/audio/example_40.mp3	\N
41	14	มา	to come	🏃	https://example.com/audio/example_41.mp3	mid
42	14	หา	to find	🔎	https://example.com/audio/example_42.mp3	\N
43	15	ขิ	to pinch	🤏	https://example.com/audio/example_43.mp3	\N
44	15	ปิ	to close	🚪	https://example.com/audio/example_44.mp3	\N
45	15	มิ	not	🚫	https://example.com/audio/example_45.mp3	\N
46	16	มี	to have	🎁	https://example.com/audio/example_46.mp3	\N
47	16	ดี	good	👍	https://example.com/audio/example_47.mp3	\N
48	16	สี	color	🌈	https://example.com/audio/example_48.mp3	\N
49	17	ขุ	to dig	⛏️	https://example.com/audio/example_49.mp3	\N
50	17	ปุ	to pop	💥	https://example.com/audio/example_50.mp3	\N
51	17	สุ	to shine	✨	https://example.com/audio/example_51.mp3	\N
52	18	ดู	to look	👀	https://example.com/audio/example_52.mp3	\N
53	18	รู้	to know	🧠	https://example.com/audio/example_53.mp3	\N
54	18	สู	to smoke	🚬	https://example.com/audio/example_54.mp3	\N
55	19	เกะ	to obstruct	🚧	https://example.com/audio/example_55.mp3	\N
56	19	เมะ	to smear	🎨	https://example.com/audio/example_56.mp3	\N
57	19	เซะ	to nudge	👉	https://example.com/audio/example_57.mp3	\N
58	20	เล	to choose	🤔	https://example.com/audio/example_58.mp3	\N
59	20	เถ	vine	🌿	https://example.com/audio/example_59.mp3	\N
60	20	เพ	for	🎯	https://example.com/audio/example_60.mp3	\N
61	21	แพะ	goat	🐐	https://example.com/audio/example_61.mp3	\N
62	21	แซะ	to pry	🛠️	https://example.com/audio/example_62.mp3	\N
63	21	แดะ	to nibble	🍽️	https://example.com/audio/example_63.mp3	\N
64	22	แพ	to lose	😿	https://example.com/audio/example_64.mp3	\N
65	22	แส	to seek	🔍	https://example.com/audio/example_65.mp3	\N
66	22	แด	red	🔴	https://example.com/audio/example_66.mp3	\N
67	23	โตะ	table	🪑	https://example.com/audio/example_67.mp3	\N
68	23	โปะ	to patch	🩹	https://example.com/audio/example_68.mp3	\N
69	23	โสะ	to protrude	📏	https://example.com/audio/example_69.mp3	\N
73	25	นำ	to lead	🧭	https://example.com/audio/example_73.mp3	\N
74	25	ทำ	to do	🛠️	https://example.com/audio/example_74.mp3	\N
75	25	ร่ำ	to weep	😢	https://example.com/audio/example_75.mp3	\N
76	26	มือ	hand	✋	https://example.com/audio/example_76.mp3	\N
77	26	สือ	media	📺	https://example.com/audio/example_77.mp3	\N
78	26	กือ	to stab	🔪	https://example.com/audio/example_78.mp3	\N
79	27	ใจ	heart	❤️	https://example.com/audio/example_79.mp3	\N
80	27	ไข	fat	🍔	https://example.com/audio/example_80.mp3	\N
81	27	ให้	to give	🎁	https://example.com/audio/example_81.mp3	\N
82	28	ฤดู	season	🍂	https://example.com/audio/example_82.mp3	\N
83	28	ฤกษ์	auspicious time	⏳	https://example.com/audio/example_83.mp3	\N
84	28	ฤๅ	or	🤔	https://example.com/audio/example_84.mp3	\N
85	29	ฦๅ	or (archaic)	📜	https://example.com/audio/example_85.mp3	\N
86	29	ฦก	to deceive (archaic)	🤥	https://example.com/audio/example_86.mp3	\N
87	29	ฦๅชา	tea (archaic)	🍵	https://example.com/audio/example_87.mp3	\N
88	30	เชื่อ	to believe	🤝	https://example.com/audio/example_88.mp3	\N
89	30	เมื่อ	when	⏰	https://example.com/audio/example_89.mp3	\N
90	30	ลื่น	slippery	🛢️	https://example.com/audio/example_90.mp3	\N
91	31	เจอ	to meet	🤝	https://example.com/audio/example_91.mp3	\N
92	31	เฒ่า	old	👴	https://example.com/audio/example_92.mp3	\N
93	31	เพ้อ	to rave	🗣️	https://example.com/audio/example_93.mp3	\N
94	32	แหะ	to clear throat	🗣️	https://example.com/audio/example_94.mp3	\N
95	32	แวะ	to stop by	🚶	https://example.com/audio/example_95.mp3	\N
96	32	แซะ	to pry	🛠️	https://example.com/audio/example_96.mp3	\N
97	77	กา	crow	🐦	https://example.com/audio/example_97.mp3	mid
98	77	มา	to come	🏃	https://example.com/audio/example_98.mp3	mid
99	77	นา	field	🌾	https://example.com/audio/example_99.mp3	mid
100	78	ก่า	to wade	🏊	https://example.com/audio/example_100.mp3	low
101	78	ห่า	storm	🌧️	https://example.com/audio/example_101.mp3	low
102	78	มา้	to come (low)	🏃	https://example.com/audio/example_102.mp3	low
103	79	ก้า	crow (falling)	🐦	https://example.com/audio/example_103.mp3	falling
104	79	ห้่า	to fall	⬇️	https://example.com/audio/example_104.mp3	falling
105	79	ม้า	horse	🐴	https://example.com/audio/example_105.mp3	falling
106	80	ก๊า	to add	➕	https://example.com/audio/example_106.mp3	high
107	80	ห๊า	to laugh	😂	https://example.com/audio/example_107.mp3	high
108	80	ม๊า	mother (high)	👩	https://example.com/audio/example_108.mp3	high
109	81	ก๋า	to stir	🥄	https://example.com/audio/example_109.mp3	rising
110	81	ห๋า	to breathe	🌬️	https://example.com/audio/example_110.mp3	rising
111	81	ม๋า	silk	🧵	https://example.com/audio/example_111.mp3	rising
112	82	มากๆ	very much	🔥	https://example.com/audio/example_112.mp3	\N
113	82	ดีๆ	very good	👍	https://example.com/audio/example_113.mp3	\N
114	82	ช้าๆ	slowly	🐢	https://example.com/audio/example_114.mp3	\N
115	83	นายฯ	Mr.	👨	https://example.com/audio/example_115.mp3	\N
116	83	คุณฯ	you (abbreviated)	👉	https://example.com/audio/example_116.mp3	\N
117	83	บริษัทฯ	company	🏢	https://example.com/audio/example_117.mp3	\N
118	84	ของต่างๆ	various things	🧳	https://example.com/audio/example_118.mp3	\N
119	84	คนอื่นๆ	other people	👥	https://example.com/audio/example_119.mp3	\N
120	84	สถานที่ต่างๆ	various places	🌍	https://example.com/audio/example_120.mp3	\N
121	85	๐๑	01	1️⃣	https://example.com/audio/example_121.mp3	\N
122	85	๐๒	02	2️⃣	https://example.com/audio/example_122.mp3	\N
123	85	๐๓	03	3️⃣	https://example.com/audio/example_123.mp3	\N
124	86	๑๐	10	🔟	https://example.com/audio/example_124.mp3	\N
125	86	๑๑	11	1️⃣1️⃣	https://example.com/audio/example_125.mp3	\N
126	86	๑๒	12	1️⃣2️⃣	https://example.com/audio/example_126.mp3	\N
127	87	๒๐	20	2️⃣0️⃣	https://example.com/audio/example_127.mp3	\N
128	87	๒๑	21	2️⃣1️⃣	https://example.com/audio/example_128.mp3	\N
129	87	๒๒	22	2️⃣2️⃣	https://example.com/audio/example_129.mp3	\N
130	88	๓๐	30	3️⃣0️⃣	https://example.com/audio/example_130.mp3	\N
131	88	๓๑	31	3️⃣1️⃣	https://example.com/audio/example_131.mp3	\N
132	88	๓๒	32	3️⃣2️⃣	https://example.com/audio/example_132.mp3	\N
133	89	๔๐	40	4️⃣0️⃣	https://example.com/audio/example_133.mp3	\N
134	89	๔๑	41	4️⃣1️⃣	https://example.com/audio/example_134.mp3	\N
135	89	๔๒	42	4️⃣2️⃣	https://example.com/audio/example_135.mp3	\N
136	90	๕๐	50	5️⃣0️⃣	https://example.com/audio/example_136.mp3	\N
137	90	๕๑	51	5️⃣1️⃣	https://example.com/audio/example_137.mp3	\N
138	90	๕๒	52	5️⃣2️⃣	https://example.com/audio/example_138.mp3	\N
139	91	๖๐	60	6️⃣0️⃣	https://example.com/audio/example_139.mp3	\N
140	91	๖๑	61	6️⃣1️⃣	https://example.com/audio/example_140.mp3	\N
141	91	๖๒	62	6️⃣2️⃣	https://example.com/audio/example_141.mp3	\N
142	92	๗๐	70	7️⃣0️⃣	https://example.com/audio/example_142.mp3	\N
143	92	๗๑	71	7️⃣1️⃣	https://example.com/audio/example_143.mp3	\N
144	92	๗๒	72	7️⃣2️⃣	https://example.com/audio/example_144.mp3	\N
145	93	๘๐	80	8️⃣0️⃣	https://example.com/audio/example_145.mp3	\N
146	93	๘๑	81	8️⃣1️⃣	https://example.com/audio/example_146.mp3	\N
147	93	๘๒	82	8️⃣2️⃣	https://example.com/audio/example_147.mp3	\N
148	94	๙๐	90	9️⃣0️⃣	https://example.com/audio/example_148.mp3	\N
149	94	๙๑	91	9️⃣1️⃣	https://example.com/audio/example_149.mp3	\N
150	94	๙๒	92	9️⃣2️⃣	https://example.com/audio/example_150.mp3	\N
151	95	ผลไม้ ฯลฯ	fruits, etc.	🍎	https://example.com/audio/example_151.mp3	\N
152	95	อาหาร ฯลฯ	food, etc.	🍽️	https://example.com/audio/example_152.mp3	\N
153	95	เครื่องดื่ม ฯลฯ	drinks, etc.	🥤	https://example.com/audio/example_153.mp3	\N
154	96	ทร์	silent (end)	🤫	https://example.com/audio/example_154.mp3	\N
155	96	วันทร์	Monday	📅	https://example.com/audio/example_155.mp3	\N
156	96	ศุกร์	Friday	📅	https://example.com/audio/example_156.mp3	\N
157	39	งู	snake	🐍	https://example.com/audio/example_157.mp3	\N
158	39	งาม	beautiful	💃	https://example.com/audio/example_158.mp3	\N
159	39	เงิน	money	💰	https://example.com/audio/example_159.mp3	\N
160	52	ดิน	soil	🌍	https://example.com/audio/example_160.mp3	\N
161	52	ดาว	star	⭐	https://example.com/audio/example_161.mp3	\N
162	52	ดัง	loud	📢	https://example.com/audio/example_162.mp3	\N
163	58	บ้าน	house	🏠	https://example.com/audio/example_163.mp3	\N
164	58	บอล	ball	⚽	https://example.com/audio/example_164.mp3	\N
165	58	ใบ	leaf	🍃	https://example.com/audio/example_165.mp3	\N
166	59	ปาก	mouth	👄	https://example.com/audio/example_166.mp3	\N
167	59	ปิด	to close	🚪	https://example.com/audio/example_167.mp3	\N
168	59	ปลา	fish	🐟	https://example.com/audio/example_168.mp3	\N
169	75	อรุณ	dawn	🌅	https://example.com/audio/example_169.mp3	\N
170	75	อะไร	what	❓	https://example.com/audio/example_170.mp3	\N
171	75	อากาศ	weather	☁️	https://example.com/audio/example_171.mp3	\N
172	33	กา	crow	🐦	https://example.com/audio/example_172.mp3	mid
173	33	กิน	to eat	🍽️	https://example.com/audio/example_173.mp3	\N
174	33	กวาง	deer	🦌	https://example.com/audio/example_174.mp3	\N
175	35	ฃวด	bottle (archaic)	🍾	https://example.com/audio/example_175.mp3	\N
176	35	ฃวน	to stir (archaic)	🥄	https://example.com/audio/example_176.mp3	\N
177	35	ฃวบ	to gulp (archaic)	🥤	https://example.com/audio/example_177.mp3	\N
178	36	คา	to stick	🩹	https://example.com/audio/example_178.mp3	\N
179	36	คู่	pair	👫	https://example.com/audio/example_179.mp3	\N
180	36	คืน	night	🌙	https://example.com/audio/example_180.mp3	\N
181	37	ฅน	person (archaic)	👤	https://example.com/audio/example_181.mp3	\N
182	37	ฅอ	neck (archaic)	🧣	https://example.com/audio/example_182.mp3	\N
183	37	ฅาง	leg (archaic)	🦵	https://example.com/audio/example_183.mp3	\N
184	38	ฆ่า	to kill	🔪	https://example.com/audio/example_184.mp3	\N
185	38	ฆ้อง	gong	🥁	https://example.com/audio/example_185.mp3	\N
186	38	ฆาน	to slaughter	🪓	https://example.com/audio/example_186.mp3	\N
187	40	จาน	plate	🍽️	https://example.com/audio/example_187.mp3	\N
188	40	จิง	really	✅	https://example.com/audio/example_188.mp3	\N
189	40	จม	to sink	🌊	https://example.com/audio/example_189.mp3	\N
190	43	ซ่อน	to hide	🙈	https://example.com/audio/example_190.mp3	\N
191	43	ซี่	slat	📏	https://example.com/audio/example_191.mp3	\N
192	43	ซัก	to wash	🧼	https://example.com/audio/example_192.mp3	\N
193	45	ญาติ	relative	👨‍👩‍👧	https://example.com/audio/example_193.mp3	\N
194	45	ญี่ปุ่น	Japan	🇯🇵	https://example.com/audio/example_194.mp3	\N
195	45	ญวน	Vietnamese	🇻🇳	https://example.com/audio/example_195.mp3	\N
196	46	ฎีกา	petition	📜	https://example.com/audio/example_196.mp3	\N
197	46	ฎีก	to appeal	⚖️	https://example.com/audio/example_197.mp3	\N
198	46	ฎัฏ	law	📖	https://example.com/audio/example_198.mp3	\N
199	47	ปฏิ	against	🚫	https://example.com/audio/example_199.mp3	\N
200	47	ปัฏ	to wrap	🎁	https://example.com/audio/example_200.mp3	\N
201	47	กัฏ	to bind	🪢	https://example.com/audio/example_201.mp3	\N
202	51	กาณ	to hear	👂	https://example.com/audio/example_202.mp3	\N
203	51	มาน	to strive	💪	https://example.com/audio/example_203.mp3	\N
204	51	กรุณา	please	🙏	https://example.com/audio/example_204.mp3	\N
205	53	ตา	eye	👁️	https://example.com/audio/example_205.mp3	\N
206	53	ตี	to hit	👊	https://example.com/audio/example_206.mp3	\N
207	53	ต่อ	to connect	🔗	https://example.com/audio/example_207.mp3	\N
208	57	น้ำ	water	💧	https://example.com/audio/example_208.mp3	\N
209	57	นอน	to sleep	😴	https://example.com/audio/example_209.mp3	\N
210	57	น้อย	little	👶	https://example.com/audio/example_210.mp3	\N
211	65	แม่	mother	👩	https://example.com/audio/example_211.mp3	\N
212	65	มือ	hand	✋	https://example.com/audio/example_212.mp3	\N
213	65	มอง	to look	👀	https://example.com/audio/example_213.mp3	\N
214	66	ยิง	to shoot	🔫	https://example.com/audio/example_214.mp3	\N
215	66	ยาว	long	📏	https://example.com/audio/example_215.mp3	\N
216	66	ยิ้ม	to smile	😊	https://example.com/audio/example_216.mp3	\N
217	67	รถ	car	🚗	https://example.com/audio/example_217.mp3	\N
218	67	รัก	love	❤️	https://example.com/audio/example_218.mp3	\N
219	67	ร้อน	hot	🔥	https://example.com/audio/example_219.mp3	\N
220	68	ลิง	monkey	🐒	https://example.com/audio/example_220.mp3	\N
221	68	ลม	wind	💨	https://example.com/audio/example_221.mp3	\N
222	68	ลืม	to forget	🤔	https://example.com/audio/example_222.mp3	\N
223	69	วัว	cow	🐄	https://example.com/audio/example_223.mp3	\N
224	69	วัน	day	📅	https://example.com/audio/example_224.mp3	\N
225	69	วาง	to place	📍	https://example.com/audio/example_225.mp3	\N
226	34	ข้าว	rice	🍚	https://example.com/audio/example_226.mp3	\N
227	34	ขา	leg	🦵	https://example.com/audio/example_227.mp3	\N
228	34	ขาด	to tear	💔	https://example.com/audio/example_228.mp3	\N
229	41	ฉาย	to show	📽️	https://example.com/audio/example_229.mp3	\N
230	41	ฉาน	to slice	🔪	https://example.com/audio/example_230.mp3	\N
231	41	ฉิม	to stab	🗡️	https://example.com/audio/example_231.mp3	\N
232	42	ช้าง	elephant	🐘	https://example.com/audio/example_232.mp3	\N
233	42	ชา	tea	🍵	https://example.com/audio/example_233.mp3	\N
234	42	ชำ	to wear out	🧦	https://example.com/audio/example_234.mp3	\N
235	44	ฌาน	meditation	🧘	https://example.com/audio/example_235.mp3	\N
236	44	ฌาปน	cremation	🔥	https://example.com/audio/example_236.mp3	\N
237	44	ฌงด	silent	🤫	https://example.com/audio/example_237.mp3	\N
238	48	ฐาน	base	🏛️	https://example.com/audio/example_238.mp3	\N
239	48	ฐิติ	stability	⚖️	https://example.com/audio/example_239.mp3	\N
240	48	ปฐม	first	1️⃣	https://example.com/audio/example_240.mp3	\N
241	49	มณโฑ	Mandodari (mythical)	👑	https://example.com/audio/example_241.mp3	\N
242	49	กาฬฑ	black	⬛	https://example.com/audio/example_242.mp3	\N
243	49	โฑ	to touch	✋	https://example.com/audio/example_243.mp3	\N
244	50	ผู้เฒ่า	elder	👴	https://example.com/audio/example_244.mp3	\N
245	50	กาฬฒ	disease	🤒	https://example.com/audio/example_245.mp3	\N
246	50	มฬ	to wither	🥀	https://example.com/audio/example_246.mp3	\N
247	54	ถ้า	if	🤔	https://example.com/audio/example_247.mp3	\N
248	54	ถอน	to pull	🪢	https://example.com/audio/example_248.mp3	\N
249	54	ถอย	to retreat	⬅️	https://example.com/audio/example_249.mp3	\N
250	55	ทาน	to eat	🍽️	https://example.com/audio/example_250.mp3	\N
251	55	ทอง	gold	🥇	https://example.com/audio/example_251.mp3	\N
252	55	ทาง	way	🛤️	https://example.com/audio/example_252.mp3	\N
253	56	ธง	flag	🏳️	https://example.com/audio/example_253.mp3	\N
254	56	ธานี	city	🏙️	https://example.com/audio/example_254.mp3	\N
255	56	ธาร	stream	🌊	https://example.com/audio/example_255.mp3	\N
256	60	ผัก	vegetable	🥕	https://example.com/audio/example_256.mp3	\N
257	60	ผี	ghost	👻	https://example.com/audio/example_257.mp3	\N
258	60	ผล	fruit	🍎	https://example.com/audio/example_258.mp3	\N
259	61	ฝน	rain	🌧️	https://example.com/audio/example_259.mp3	\N
260	61	ฝา	lid	🛢️	https://example.com/audio/example_260.mp3	\N
261	61	ฝัน	dream	💭	https://example.com/audio/example_261.mp3	\N
262	62	พ่อ	father	👨	https://example.com/audio/example_262.mp3	\N
263	62	พูด	to speak	🗣️	https://example.com/audio/example_263.mp3	\N
264	62	พลัง	power	💪	https://example.com/audio/example_264.mp3	\N
265	63	ฟัน	teeth	🦷	https://example.com/audio/example_265.mp3	\N
266	63	ฟ้า	sky	☁️	https://example.com/audio/example_266.mp3	\N
267	63	ฟรี	free	🎉	https://example.com/audio/example_267.mp3	\N
268	64	ภรรยา	wife	👩	https://example.com/audio/example_268.mp3	\N
269	64	ภาพ	picture	🖼️	https://example.com/audio/example_269.mp3	\N
270	64	ภาร	burden	🎒	https://example.com/audio/example_270.mp3	\N
271	70	ศาล	court	⚖️	https://example.com/audio/example_271.mp3	\N
272	70	ศิลป์	art	🎨	https://example.com/audio/example_272.mp3	\N
273	70	ศรี	glory	✨	https://example.com/audio/example_273.mp3	\N
274	71	กษณะ	appearance	👀	https://example.com/audio/example_274.mp3	\N
275	71	รษา	language	🗣️	https://example.com/audio/example_275.mp3	\N
276	71	กษมา	forgiveness	🙏	https://example.com/audio/example_276.mp3	\N
277	72	สวน	garden	🌳	https://example.com/audio/example_277.mp3	\N
278	72	สอน	to teach	📚	https://example.com/audio/example_278.mp3	\N
279	72	สูง	tall	📏	https://example.com/audio/example_279.mp3	\N
280	73	หาด	beach	🏖️	https://example.com/audio/example_280.mp3	\N
281	73	หาย	to disappear	💨	https://example.com/audio/example_281.mp3	\N
282	73	หิว	hungry	🍽️	https://example.com/audio/example_282.mp3	\N
283	74	ฬหา	to search	🔍	https://example.com/audio/example_283.mp3	\N
284	74	ฬิบ	to sip	🥤	https://example.com/audio/example_284.mp3	\N
285	74	ฬาด	to pour	💧	https://example.com/audio/example_285.mp3	\N
286	76	ฮา	to laugh	😂	https://example.com/audio/example_286.mp3	\N
287	76	ฮี	to stretch	🧘	https://example.com/audio/example_287.mp3	\N
288	76	ฮอ	to yawn	😴	https://example.com/audio/example_288.mp3	\N
\.


--
-- Data for Name: Item; Type: TABLE DATA; Schema: thai; Owner: postgres
--

COPY thai."Item" (id, set_id, symbol, pronunciation, meaning, mnemonic, emoji, ipa, audiourl, tone, consonantclass, vowellength, frequency, tags, "syllableType") FROM stdin;
1	1	เอีย	ia	to lose	Sounds like "ia" in "media"	😔	ia̯	https://example.com/audio/item_1.mp3		\N	long	\N	{}	\N
2	1	อัว	ua	head	Similar to "ua" in "aura"	👤	ua̯	https://example.com/audio/item_2.mp3		\N	long	\N	{}	\N
3	1	ไอ	ai	wood	Like "ai" in "aisle"	🌳	ai̯	https://example.com/audio/item_3.mp3		\N	long	\N	{}	\N
4	1	เอา	ao	light (weight)	Similar to "ow" in "cow"	🏋️	au̯	https://example.com/audio/item_4.mp3		\N	long	\N	{}	\N
5	2	เอือ	uea	blood	Sounds like "uea" in "leisure"	🩸	ɯa̯	https://example.com/audio/item_5.mp3		\N	long	\N	{}	\N
6	2	เอย	oei	to reveal	Like "oy" in "boy"	🔍	ɤi̯	https://example.com/audio/item_6.mp3		\N	long	\N	{}	\N
7	2	อย	oi	mountain	Similar to "oi" in "coin"	⛰️	ɔi̯	https://example.com/audio/item_7.mp3		\N	long	\N	{}	\N
8	2	อวย	uai	to help	Like "uai" in "why"	🤝	uai̯	https://example.com/audio/item_8.mp3		\N	long	\N	{}	\N
9	3	เอือะ	uea (short)	to meddle	Short "uea" sound	🤷	ɯa̯ʔ	https://example.com/audio/item_9.mp3		\N	short	\N	{}	\N
10	3	อัวะ	ua (short)	body (short)	Short "ua" sound	🧍	ua̯ʔ	https://example.com/audio/item_10.mp3		\N	short	\N	{}	\N
11	3	เออะ	oe (short)	let’s	Short "oe" sound	🤗	ɤʔ	https://example.com/audio/item_11.mp3		\N	short	\N	{}	\N
12	3	แอะ	ae (short)	goat	Short "ae" sound	🐐	ɛʔ	https://example.com/audio/item_12.mp3		\N	short	\N	{}	\N
13	4	อะ	a	to estimate	Short "a" like in "cat"	🤔	a	https://example.com/audio/item_13.mp3		\N	short	\N	{}	\N
14	4	อา	aa	to lead	Like "aa" in "father"	🚶	aː	https://example.com/audio/item_14.mp3		\N	long	\N	{}	\N
15	4	อิ	i	to pinch	Short "i" like in "sit"	🤏	i	https://example.com/audio/item_15.mp3		\N	short	\N	{}	\N
16	4	อี	ii	to have	Like "ee" in "see"	🎁	iː	https://example.com/audio/item_16.mp3		\N	long	\N	{}	\N
21	5	แอะ	ae	goat	Short "ae" sound	🐐	ɛ	https://example.com/audio/item_21.mp3		\N	short	\N	{}	\N
22	6	แอ	ae	to lose	Like "a" in "cat"	😿	ɛː	https://example.com/audio/item_22.mp3		\N	long	\N	{}	\N
23	6	โอะ	o	table, big	Short "o" like "lot" or "go"	🪑🐘	o	https://example.com/audio/item_23.mp3		\N	short	\N	{}	\N
25	7	อำ	am	to lead	Like "um" in "gum"	🧭	am	https://example.com/audio/item_25.mp3		\N	\N	\N	{}	\N
26	7	อือ	ue	hand	Like "ue" in "blue"	✋	ɯː	https://example.com/audio/item_26.mp3		\N	\N	\N	{}	\N
27	7	ใอ	ai	heart	Like "ai" in "aisle"	❤️	ai̯	https://example.com/audio/item_27.mp3		\N	\N	\N	{}	\N
28	7	ฤ	rue	season	Like "rue" in "true"	🍂	rɯ	https://example.com/audio/item_28.mp3		\N	\N	\N	{}	\N
29	8	ฦ	lue	or (archaic)	Like "lue" in "blue"	📜	lɯ	https://example.com/audio/item_29.mp3		\N	\N	\N	{}	\N
30	8	เ-ือ	ue	to believe	Like "ue" in "blue"	🤝	ɯː	https://example.com/audio/item_30.mp3		\N	\N	\N	{}	\N
31	8	เ-อ	oe	to meet	Like "oe" in "toe"	🤝	ɤː	https://example.com/audio/item_31.mp3		\N	\N	\N	{}	\N
32	8	แ-ะ	ae	to clear throat	Short "ae" sound	🗣️	ɛ	https://example.com/audio/item_32.mp3		\N	\N	\N	{}	\N
39	13	ง	ng	nasal consonant	Like "ng" in "sing"	🐍	ŋ	https://example.com/audio/item_39.mp3		low	\N	\N	{}	\N
33	14	ก	k	initial consonant	Like "k" in "kite"	🐦	k	https://example.com/audio/item_33.mp3		mid	\N	\N	{}	\N
40	14	จ	ch	affricate consonant	Like "ch" in "chair"	🍽️	tɕ	https://example.com/audio/item_40.mp3		mid	\N	\N	{}	\N
43	15	ซ	s	fricative consonant	Like "s" in "sun"	🧼	s	https://example.com/audio/item_43.mp3		\N	\N	\N	{}	\N
45	15	ญ	y	approximant consonant	Like "y" in "yes"	👨‍👩‍👧	j	https://example.com/audio/item_45.mp3		low	\N	\N	{}	\N
46	15	ฎ	d	stop consonant	Like "d" in "dog"	📜	d	https://example.com/audio/item_46.mp3		mid	\N	\N	{}	\N
51	15	ณ	n	nasal consonant	Like "n" in "nice"	👂	n	https://example.com/audio/item_51.mp3		low	\N	\N	{}	\N
53	15	ต	t	stop consonant	Like "t" in "top"	👁️	t	https://example.com/audio/item_53.mp3		mid	\N	\N	{}	\N
52	37	ด	d	stop consonant	Like "d" in "dog"	🌍	d	https://example.com/audio/item_52.mp3		mid	\N	\N	{}	\N
58	37	บ	b	stop consonant	Like "b" in "ball"	🏠	b	https://example.com/audio/item_58.mp3		mid	\N	\N	{}	\N
57	16	น	n	nasal consonant	Like "n" in "nice"	💧	n	https://example.com/audio/item_57.mp3		low	\N	\N	{}	\N
65	16	ม	m	nasal consonant	Like "m" in "moon"	👩	m	https://example.com/audio/item_65.mp3		low	\N	\N	{}	\N
66	16	ย	y	approximant consonant	Like "y" in "yes"	🔫	j	https://example.com/audio/item_66.mp3		low	\N	\N	{}	\N
67	16	ร	r	trill consonant	Like "r" in "run"	🚗	r	https://example.com/audio/item_67.mp3		low	\N	\N	{}	\N
68	16	ล	l	lateral consonant	Like "l" in "love"	🐒	l	https://example.com/audio/item_68.mp3		low	\N	\N	{}	\N
69	16	ว	w	approximant consonant	Like "w" in "win"	🐄	w	https://example.com/audio/item_69.mp3		low	\N	\N	{}	\N
34	17	ข	kh	aspirated consonant	Like "kh" in "khan"	🍚	kʰ	https://example.com/audio/item_34.mp3		high	\N	\N	{}	\N
41	17	ฉ	ch	aspirated consonant	Like "ch" in "chair"	📽️	tɕ	https://example.com/audio/item_41.mp3		high	\N	\N	{}	\N
44	17	ฌ	ch	aspirated consonant	Like "ch" in "chair"	🧘	tɕ	https://example.com/audio/item_44.mp3		high	\N	\N	{}	\N
47	17	ฏ	t	stop consonant	Like "t" in "top"	🚫	t	https://example.com/audio/item_47.mp3		mid	\N	\N	{}	\N
55	18	ท	th	aspirated consonant	Like "th" in "think"	🍽️	tʰ	https://example.com/audio/item_55.mp3		high	\N	\N	{}	\N
60	18	ผ	ph	aspirated consonant	Like "ph" in "phone"	🥕	pʰ	https://example.com/audio/item_60.mp3		high	\N	\N	{}	\N
61	18	ฝ	f	fricative consonant	Like "f" in "fish"	🌧️	f	https://example.com/audio/item_61.mp3		high	\N	\N	{}	\N
62	19	พ	ph	aspirated consonant	Like "ph" in "phone"	👨	pʰ	https://example.com/audio/item_62.mp3		high	\N	\N	{}	\N
63	19	ฟ	f	fricative consonant	Like "f" in "fish"	🦷	f	https://example.com/audio/item_63.mp3		high	\N	\N	{}	\N
73	20	ห	h	fricative consonant	Like "h" in "hat"	🏖️	h	https://example.com/audio/item_73.mp3		high	\N	\N	{}	\N
74	20	ฬ	l	lateral consonant	Like "l" in "love"	🔍	l	https://example.com/audio/item_74.mp3		low	\N	\N	{}	\N
38	21	ฆ	kh	aspirated consonant	Like "kh" in "khan"	🔪	kʰ	https://example.com/audio/item_38.mp3		\N	\N	\N	{}	\N
42	22	ช	ch	aspirated consonant	Like "ch" in "chair"	🐘	tɕ	https://example.com/audio/item_42.mp3		high	\N	\N	{}	\N
70	23	ศ	s	fricative consonant	Like "s" in "sun"	⚖️	s	https://example.com/audio/item_70.mp3		low	\N	\N	{}	\N
48	24	ฐ	th	aspirated consonant	Like "th" in "think"	🏛️	tʰ	https://example.com/audio/item_48.mp3		high	\N	\N	{}	\N
49	25	ฑ	th	aspirated consonant	Like "th" in "think"	👑	tʰ	https://example.com/audio/item_49.mp3		high	\N	\N	{}	\N
50	25	ฒ	th	aspirated consonant	Like "th" in "think"	👴	tʰ	https://example.com/audio/item_50.mp3		high	\N	\N	{}	\N
54	25	ถ	th	aspirated consonant	Like "th" in "think"	🤔	tʰ	https://example.com/audio/item_54.mp3		high	\N	\N	{}	\N
56	25	ธ	th	aspirated consonant	Like "th" in "think"	🏳️	tʰ	https://example.com/audio/item_56.mp3		high	\N	\N	{}	\N
64	26	ภ	ph	aspirated consonant	Like "ph" in "phone"	👩	pʰ	https://example.com/audio/item_64.mp3		high	\N	\N	{}	\N
76	27	ฮ	h	fricative consonant	Like "h" in "hat"	😂	h	https://example.com/audio/item_76.mp3		low	\N	\N	{}	\N
17	32	อุ	u	to dig	Short "u" like in "put"	⛏️	u	https://example.com/audio/item_17.mp3		\N	short	\N	{}	\N
18	32	อู	uu	to look	Like "oo" in "moon"	👀	uː	https://example.com/audio/item_18.mp3		\N	long	\N	{}	\N
35	33	ฃ	kh	aspirated consonant (archaic)	Like "kh" in "khan"	🍾	kʰ	https://example.com/audio/item_35.mp3		\N	\N	\N	{}	\N
36	33	ค	kh	aspirated consonant	Like "kh" in "khan"	🌙	kʰ	https://example.com/audio/item_36.mp3		low	\N	\N	{}	\N
37	33	ฅ	kh	aspirated consonant (archaic)	Like "kh" in "khan"	👤	kʰ	https://example.com/audio/item_37.mp3		\N	\N	\N	{}	\N
71	34	ษ	s	fricative consonant	Like "s" in "sun"	👀	s	https://example.com/audio/item_71.mp3		low	\N	\N	{}	\N
72	34	ส	s	fricative consonant	Like "s" in "sun"	🌳	s	https://example.com/audio/item_72.mp3		low	\N	\N	{}	\N
24	6	โ	o (long)	big	Like 'o' in 'go' but longer	🐘	oː	https://example.com/audio/item_24.mp3		\N	long	\N	{}	\N
20	5	เอ	e (long)	to choose	Like "e" in "bed"	🤔	eː	https://example.com/audio/item_20.mp3		\N	long	\N	{}	\N
19	5	เอะ	e (short)	to obstruct	Short "e" like in "bed"	🚧	e	https://example.com/audio/item_19.mp3		\N	short	\N	{}	\N
92	35	๗	seven	Thai numeral seven	Like "7" in "English"	7️⃣	seven	https://example.com/audio/item_92.mp3		\N	\N	\N	{}	\N
93	35	๘	eight	Thai numeral eight	Like "8" in "English"	8️⃣	eight	https://example.com/audio/item_93.mp3		\N	\N	\N	{}	\N
94	35	๙	nine	Thai numeral nine	Like "9" in "English"	9️⃣	nine	https://example.com/audio/item_94.mp3		\N	\N	\N	{}	\N
87	39	๒	two	Thai numeral two	Like "2" in "English"	2️⃣	two	https://example.com/audio/item_87.mp3		\N	\N	\N	{}	\N
95	36	ฯลฯ	et cetera	et cetera marker	Indicates more items	📋	et cetera	https://example.com/audio/item_95.mp3		\N	\N	\N	{}	\N
96	36	์	silent marker	silent marker	Silences the consonant	🤫	silent marker	https://example.com/audio/item_96.mp3		\N	\N	\N	{}	\N
59	37	ป	p	stop consonant	Like "p" in "pen"	👄	p	https://example.com/audio/item_59.mp3		mid	\N	\N	{}	\N
75	37	อ	(silent)	vowel carrier	Silent, used as a vowel base	🌅	(silent)	https://example.com/audio/item_75.mp3		mid	\N	\N	{}	\N
77	38	(none)	mid tone	mid tone (no marker)	Neutral pitch	🐦		https://example.com/audio/item_77.mp3		\N	\N	\N	{mid}	\N
78	38	่	low tone	low tone marker	Low pitch like a whisper	🌧️	˨	https://example.com/audio/item_78.mp3		\N	\N	\N	{low}	\N
79	38	้	falling tone	falling tone marker	Falling pitch like a slide	🐴	˥˩	https://example.com/audio/item_79.mp3		\N	\N	\N	{falling}	\N
80	38	๊	high tone	high tone marker	High pitch like a shout	😂	˦	https://example.com/audio/item_80.mp3		\N	\N	\N	{high}	\N
81	38	๋	rising tone	rising tone marker	Rising pitch like a question	🤷	˩˥	https://example.com/audio/item_81.mp3		\N	\N	\N	{rising}	\N
88	39	๓	three	Thai numeral three	Like "3" in "English"	3️⃣	three	https://example.com/audio/item_88.mp3		\N	\N	\N	{}	\N
89	39	๔	four	Thai numeral four	Like "4" in "English"	4️⃣	four	https://example.com/audio/item_89.mp3		\N	\N	\N	{}	\N
90	39	๕	five	Thai numeral five	Like "5" in "English"	5️⃣	five	https://example.com/audio/item_90.mp3		\N	\N	\N	{}	\N
91	39	๖	six	Thai numeral six	Like "6" in "English"	6️⃣	six	https://example.com/audio/item_91.mp3		\N	\N	\N	{}	\N
82	36	ๆ	repetition	repetition marker	Repeats the previous word	🔄	repetition	https://example.com/audio/item_82.mp3		\N	\N	\N	{}	\N
83	36	ฯ	abbreviation	abbreviation marker	Shortens a word or phrase	📝	abbreviation	https://example.com/audio/item_83.mp3		\N	\N	\N	{}	\N
84	36	ๆลฯ	et cetera	et cetera marker	Indicates more items	📋	et cetera	https://example.com/audio/item_84.mp3		\N	\N	\N	{}	\N
85	35	๐	zero	Thai numeral zero	Like "0" in English	0️⃣	zero	https://example.com/audio/item_85.mp3		\N	\N	\N	{}	\N
86	35	๑	one	Thai numeral one	Like "1" in English	1️⃣	one	https://example.com/audio/item_86.mp3		\N	\N	\N	{}	\N
\.


--
-- Data for Name: Progress; Type: TABLE DATA; Schema: thai; Owner: postgres
--

COPY thai."Progress" (id, user_id, item_id, completed, tone) FROM stdin;
\.


--
-- Data for Name: QuizAnswer; Type: TABLE DATA; Schema: thai; Owner: postgres
--

COPY thai."QuizAnswer" (id, quiz_session_id, item_id, "selectedTone", "isCorrect", "createdAt") FROM stdin;
\.


--
-- Data for Name: QuizSession; Type: TABLE DATA; Schema: thai; Owner: postgres
--

COPY thai."QuizSession" (id, user_id, score, total, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: Set; Type: TABLE DATA; Schema: thai; Owner: postgres
--

COPY thai."Set" (id, label, category, description, difficulty, "toneFocus") FROM stdin;
1	Diphthongs Set 1	Diphthongs	Basic set	1	{}
2	Diphthongs Set 2	Diphthongs	Intermediate set	2	{}
3	Diphthongs Set 3	Diphthongs	Advanced set	2	{}
4	Vowels Set 1	Vowels	Basic set	1	{}
5	Vowels Set 2	Vowels	Intermediate set	2	{}
6	Vowels Set 3	Vowels	Advanced set	2	{}
7	Vowels Set 4	Vowels	Special set	3	{}
8	Vowels Set 5	Vowels	General set	1	{}
13	Consonants Low Tone Set 1	Consonants	Basic set	1	{low}
14	Consonants Mid Tone Set 1	Consonants	Basic set	1	{mid}
15	Consonants Mid Tone Set 2	Consonants	Intermediate set	2	{mid}
16	Consonants Mid Tone Set 3	Consonants	Advanced set	2	{mid}
17	Consonants High Tone Set 1	Consonants	Basic set	1	{high}
18	Consonants High Tone Set 2	Consonants	Intermediate set	2	{high}
19	Consonants High Tone Set 3	Consonants	Advanced set	2	{high}
20	Consonants High Tone Set 4	Consonants	Special set	3	{high}
21	Archaic Kh Consonants	Consonants	Archaic kh sounds	2	{mid}
22	Ch Consonants High Tone	Consonants	Ch sounds high tone	1	{high}
23	S Consonants High Tone	Consonants	S sounds high tone	2	{high}
24	Th Consonants High Tone 1	Consonants	Th sounds high tone part 1	1	{high}
25	Th Consonants High Tone 2	Consonants	Th sounds high tone part 2	2	{high}
26	Ph Consonants High Tone	Consonants	Ph sounds high tone	2	{high}
27	H Consonants High Tone	Consonants	H sounds high tone	3	{high}
28	Th Consonants High Tone 1	Consonants	Th sounds high tone part 1	1	{high}
29	Th Consonants High Tone 2	Consonants	Th sounds high tone part 2	2	{high}
30	Ph Consonants High Tone	Consonants	Ph sounds high tone	2	{high}
31	H Consonants High Tone	Consonants	H sounds high tone	3	{high}
32	U Sounds	Vowels	U vowel sounds	1	{}
33	Kh Variants	Consonants	Kh consonant variants	2	{high,low}
34	S Variants	Consonants	S consonant variants	2	{low}
35	Numerals Set 2	Numerals	Thai numerals 0 and 7-9	1	{}
36	Markers Set 1	Markers	Various Thai markers for repetition, abbreviation, etc.	2	{}
37	Consonants Mid Tone Set 4	Consonants	Mid-class consonants producing mid tone	1	{mid}
38	Tone Markers Set 1	Tone Markers	Markers for mid, low, falling, high, and rising tones	2	{mid,low,falling,high,rising}
39	Numerals Set 1	Numerals	Thai numerals 2-6	1	{}
\.


--
-- Data for Name: User; Type: TABLE DATA; Schema: thai; Owner: postgres
--

COPY thai."User" (id, username, email) FROM stdin;
\.


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: thai; Owner: postgres
--

COPY thai._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
2ac05737-d9ab-4d21-854b-de9a81f087f0	446889b88fa3bd6403296d032747beb064ff5fbec85667570c489ccc4a685276	2025-03-16 16:56:51.749376+00	20250316165650_add_tone_fields	\N	\N	2025-03-16 16:56:50.408333+00	1
\.


--
-- Name: Example_id_seq; Type: SEQUENCE SET; Schema: thai; Owner: postgres
--

SELECT pg_catalog.setval('thai."Example_id_seq"', 288, true);


--
-- Name: Item_id_seq; Type: SEQUENCE SET; Schema: thai; Owner: postgres
--

SELECT pg_catalog.setval('thai."Item_id_seq"', 96, true);


--
-- Name: Progress_id_seq; Type: SEQUENCE SET; Schema: thai; Owner: postgres
--

SELECT pg_catalog.setval('thai."Progress_id_seq"', 1, false);


--
-- Name: QuizAnswer_id_seq; Type: SEQUENCE SET; Schema: thai; Owner: postgres
--

SELECT pg_catalog.setval('thai."QuizAnswer_id_seq"', 1, false);


--
-- Name: QuizSession_id_seq; Type: SEQUENCE SET; Schema: thai; Owner: postgres
--

SELECT pg_catalog.setval('thai."QuizSession_id_seq"', 1, false);


--
-- Name: Set_id_seq; Type: SEQUENCE SET; Schema: thai; Owner: postgres
--

SELECT pg_catalog.setval('thai."Set_id_seq"', 34, true);


--
-- Name: User_id_seq; Type: SEQUENCE SET; Schema: thai; Owner: postgres
--

SELECT pg_catalog.setval('thai."User_id_seq"', 1, false);


--
-- Name: Example Example_pkey; Type: CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."Example"
    ADD CONSTRAINT "Example_pkey" PRIMARY KEY (id);


--
-- Name: Item Item_pkey; Type: CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."Item"
    ADD CONSTRAINT "Item_pkey" PRIMARY KEY (id);


--
-- Name: Progress Progress_pkey; Type: CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."Progress"
    ADD CONSTRAINT "Progress_pkey" PRIMARY KEY (id);


--
-- Name: QuizAnswer QuizAnswer_pkey; Type: CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."QuizAnswer"
    ADD CONSTRAINT "QuizAnswer_pkey" PRIMARY KEY (id);


--
-- Name: QuizSession QuizSession_pkey; Type: CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."QuizSession"
    ADD CONSTRAINT "QuizSession_pkey" PRIMARY KEY (id);


--
-- Name: Set Set_pkey; Type: CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."Set"
    ADD CONSTRAINT "Set_pkey" PRIMARY KEY (id);


--
-- Name: User User_pkey; Type: CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."User"
    ADD CONSTRAINT "User_pkey" PRIMARY KEY (id);


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: Example_id_idx; Type: INDEX; Schema: thai; Owner: postgres
--

CREATE INDEX "Example_id_idx" ON thai."Example" USING btree (id);


--
-- Name: Item_id_idx; Type: INDEX; Schema: thai; Owner: postgres
--

CREATE INDEX "Item_id_idx" ON thai."Item" USING btree (id);


--
-- Name: Progress_user_id_item_id_idx; Type: INDEX; Schema: thai; Owner: postgres
--

CREATE INDEX "Progress_user_id_item_id_idx" ON thai."Progress" USING btree (user_id, item_id);


--
-- Name: QuizAnswer_quiz_session_id_item_id_idx; Type: INDEX; Schema: thai; Owner: postgres
--

CREATE INDEX "QuizAnswer_quiz_session_id_item_id_idx" ON thai."QuizAnswer" USING btree (quiz_session_id, item_id);


--
-- Name: QuizSession_user_id_idx; Type: INDEX; Schema: thai; Owner: postgres
--

CREATE INDEX "QuizSession_user_id_idx" ON thai."QuizSession" USING btree (user_id);


--
-- Name: Set_id_idx; Type: INDEX; Schema: thai; Owner: postgres
--

CREATE INDEX "Set_id_idx" ON thai."Set" USING btree (id);


--
-- Name: User_email_key; Type: INDEX; Schema: thai; Owner: postgres
--

CREATE UNIQUE INDEX "User_email_key" ON thai."User" USING btree (email);


--
-- Name: User_id_idx; Type: INDEX; Schema: thai; Owner: postgres
--

CREATE INDEX "User_id_idx" ON thai."User" USING btree (id);


--
-- Name: User_username_key; Type: INDEX; Schema: thai; Owner: postgres
--

CREATE UNIQUE INDEX "User_username_key" ON thai."User" USING btree (username);


--
-- Name: Example Example_item_id_fkey; Type: FK CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."Example"
    ADD CONSTRAINT "Example_item_id_fkey" FOREIGN KEY (item_id) REFERENCES thai."Item"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Item Item_set_id_fkey; Type: FK CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."Item"
    ADD CONSTRAINT "Item_set_id_fkey" FOREIGN KEY (set_id) REFERENCES thai."Set"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Progress Progress_item_id_fkey; Type: FK CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."Progress"
    ADD CONSTRAINT "Progress_item_id_fkey" FOREIGN KEY (item_id) REFERENCES thai."Item"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Progress Progress_user_id_fkey; Type: FK CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."Progress"
    ADD CONSTRAINT "Progress_user_id_fkey" FOREIGN KEY (user_id) REFERENCES thai."User"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: QuizAnswer QuizAnswer_item_id_fkey; Type: FK CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."QuizAnswer"
    ADD CONSTRAINT "QuizAnswer_item_id_fkey" FOREIGN KEY (item_id) REFERENCES thai."Item"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: QuizAnswer QuizAnswer_quiz_session_id_fkey; Type: FK CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."QuizAnswer"
    ADD CONSTRAINT "QuizAnswer_quiz_session_id_fkey" FOREIGN KEY (quiz_session_id) REFERENCES thai."QuizSession"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: QuizSession QuizSession_user_id_fkey; Type: FK CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."QuizSession"
    ADD CONSTRAINT "QuizSession_user_id_fkey" FOREIGN KEY (user_id) REFERENCES thai."User"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- PostgreSQL database dump complete
--


  `.trim(); // Replace <CONTENT_OF_DOCUMENT> with the actual dump content if needed
}
console.log(POSTGRES_DUMP_PATH);
// Mapping of PostgreSQL types to MySQL types
const TYPE_MAPPING = {
    integer: 'INT',
    text: 'TEXT',
    'text[]': 'JSON', // Convert PostgreSQL arrays to JSON
    'timestamp(3) without time zone': 'DATETIME',
    boolean: 'BOOLEAN',
    'character varying(36)': 'VARCHAR(36)',
    'character varying(64)': 'VARCHAR(64)',
    'character varying(255)': 'VARCHAR(255)',
};

// Function to convert PostgreSQL schema and table creation to MySQL
function convertCreateTable(sqlLine) {
    // Remove schema prefix (thai.)
    //sqlLine = sqlLine.replace(/thai\."/g, '').replace(/"/g, '`');
    sqlLine = sqlLine.replace(/thai\."/g, '`').replace(/"/g, '`').replace(/\./g, '');

    // Skip sequences; we'll use AUTO_INCREMENT instead
    if (/CREATE SEQUENCE/.test(sqlLine)) {
        return null;
    }

    // Convert CREATE TABLE statements
    if (/CREATE TABLE/.test(sqlLine)) {
        // Replace data types
        for (const [pgType, mysqlType] of Object.entries(TYPE_MAPPING)) {
            sqlLine = sqlLine.replace(new RegExp(` ${pgType} `, 'g'), ` ${mysqlType} `);
        }

        // Replace DEFAULT nextval(...) with AUTO_INCREMENT
        sqlLine = sqlLine.replace(/ALTER TABLE ONLY \w+ ALTER COLUMN id SET DEFAULT nextval\(.*\);/g, '');

        // Add AUTO_INCREMENT to primary key columns
        sqlLine = sqlLine.replace(/id INT NOT NULL,/, 'id INT NOT NULL AUTO_INCREMENT,');

        // Replace array default values
        sqlLine = sqlLine.replace(/{}/g, '[]'); // JSON array default

        // Remove PostgreSQL-specific SET commands
        if (/SET /.test(sqlLine) && !/CREATE TABLE/.test(sqlLine)) {
            return null;
        }
    }
    console.log(`sqlite:${sqlLine}`);
    return sqlLine;
}

// Function to convert PostgreSQL COPY data to MySQL INSERT statements
function convertCopyToInsert(tableName, columns, dataLines) {
    tableName = tableName.replace(/thai\."/g, '').replace(/"/g, '`');
    columns = columns.map(col => col.replace(/"/g, '`'));

    let insertStatements = [];
    const insertBase = `INSERT INTO \`${tableName}\` (${columns.join(', ')}) VALUES `;

    const values = [];
    for (const line of dataLines) {
        if (line.trim() === '\\.') break;
        const row = line.trim().split('\t');
        // Convert \N to NULL, handle JSON arrays
        const processedRow = row.map(val => (val === '\\N' ? 'NULL' : val));
        // Handle array types (convert to JSON)
        for (let i = 0; i < columns.length; i++) {
            if (['tags', 'toneFocus'].some(col => columns[i].includes(col))) {
                if (processedRow[i] !== 'NULL') {
                    const arrayVal = processedRow[i].replace(/^{|}$/g, '').split(',');
                    processedRow[i] = arrayVal.length === 1 && arrayVal[0] === '' ? '[]' : JSON.stringify(arrayVal.filter(val => val));
                    processedRow[i] = `'${processedRow[i]}'`;
                }
            }
        }
        values.push(`(${processedRow.join(', ')})`);
    }

    if (values.length) {
        insertStatements.push(`${insertBase}${values.join(', ')};`);
    }

    return insertStatements;
}

// Function to convert PostgreSQL constraints and indexes to MySQL
function convertConstraintsAndIndexes(sqlLine) {
    sqlLine = sqlLine.replace(/thai\."/g, '').replace(/"/g, '`');

    // Convert UNIQUE indexes
    const uniqueMatch = sqlLine.match(/CREATE UNIQUE INDEX (\w+) ON (\w+) USING btree \((.+)\);/);
    if (uniqueMatch) {
        const [, indexName, tableName, columns] = uniqueMatch;
        return `CREATE UNIQUE INDEX \`${indexName}\` ON \`${tableName}\` (${columns});`;
    }

    // Convert regular indexes
    const indexMatch = sqlLine.match(/CREATE INDEX (\w+) ON (\w+) USING btree \((.+)\);/);
    if (indexMatch) {
        const [, indexName, tableName, columns] = indexMatch;
        return `CREATE INDEX \`${indexName}\` ON \`${tableName}\` (${columns});`;
    }

    // Convert foreign key constraints
    const fkMatch = sqlLine.match(
        /ALTER TABLE ONLY (\w+) ADD CONSTRAINT (\w+) FOREIGN KEY \((.+)\) REFERENCES (\w+)\((.+)\) ON UPDATE CASCADE ON DELETE RESTRICT;/
    );
    if (fkMatch) {
        const [, tableName, constraintName, fkColumn, refTable, refColumn] = fkMatch;
        return `ALTER TABLE \`${tableName}\` ADD CONSTRAINT \`${constraintName}\` FOREIGN KEY (\`${fkColumn}\`) REFERENCES \`${refTable}\`(\`${refColumn}\`) ON UPDATE CASCADE ON DELETE RESTRICT;`;
    }

    return null;
}

// Main function to process the dump and migrate to MySQL
async function migratePostgresToMysql() {
    let conn;
    try {
        conn = await mysql.createConnection(MYSQL_CONFIG);
        console.log('Connected to MySQL database');

        // Read the PostgreSQL dump (either from file or content)
        const dumpContent = POSTGRES_DUMP_CONTENT || (await readFile(POSTGRES_DUMP_PATH, 'utf8'));
        const lines = dumpContent.split('\n');
        console.log(`lines length ${lines.length}`);
        let currentTable = null;
        let currentColumns = null;
        let dataLines = [];
        let inCopy = false;

        for (const line of lines) {
            const trimmedLine = line.trim();

            // Skip comments and empty lines
            if (trimmedLine.startsWith('--') || !trimmedLine) continue;

            // Handle CREATE TABLE statements
            if (/CREATE TABLE/.test(trimmedLine)) {

                const converted = convertCreateTable(trimmedLine);
                if (converted) {
                    try {
                        console.log(`converted: ${converted}`)
                        await conn.execute(converted);
                        console.log(`Created table: ${converted.match(/CREATE TABLE `(\w+)`/)[1]}`);
                    } catch (err) {
                        console.error(`Error creating table: ${err.message}`);
                        console.log(`SQL: ${converted}`);
                    }
                }
            }

            // Handle COPY statements (data loading)
            if (/COPY/.test(trimmedLine)) {
                const match = trimmedLine.match(/COPY thai\."(\w+)" \((.+)\) FROM stdin;/);
                if (match) {
                    currentTable = match[1];
                    currentColumns = match[2].split(', ');
                    inCopy = true;
                    dataLines = [];
                    continue;
                }
            }

            // Collect data lines during COPY
            if (inCopy) {
                if (trimmedLine === '\\.') {
                    inCopy = false;
                    const insertStatements = convertCopyToInsert(currentTable, currentColumns, dataLines);
                    for (const stmt of insertStatements) {
                        try {
                            await conn.execute(stmt);
                            console.log(`Inserted data into ${currentTable}`);
                        } catch (err) {
                            console.error(`Error inserting data: ${err.message}`);
                            console.log(`SQL: ${stmt}`);
                        }
                    }
                    await conn.commit();
                } else {
                    dataLines.push(trimmedLine);
                }
            }

            // Handle constraints and indexes
            if (/ADD CONSTRAINT|CREATE INDEX|CREATE UNIQUE INDEX/.test(trimmedLine)) {
                const converted = convertConstraintsAndIndexes(trimmedLine);
                if (converted) {
                    try {
                        await conn.execute(converted);
                        console.log(`Applied constraint/index: ${converted}`);
                    } catch (err) {
                        console.error(`Error applying constraint/index: ${err.message}`);
                        console.log(`SQL: ${converted}`);
                    }
                }
            }
        }

        await conn.commit();
        console.log('Migration completed successfully!');
    } catch (err) {
        console.error(`Error during migration: ${err.message}`);
    } finally {
        if (conn) {
            await conn.end();
        }
    }
}

// Run the migration
migratePostgresToMysql().catch(console.error);