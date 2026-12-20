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
-- Name: example; Type: TABLE; Schema: thai; Owner: postgres
--

CREATE TABLE thai.example (
    id integer NOT NULL,
    item_id integer NOT NULL,
    thai text NOT NULL,
    translation text NOT NULL,
    emoji text,
    audio_url text,
    tone text
);


ALTER TABLE thai.example OWNER TO postgres;

--
-- Name: example_id_seq; Type: SEQUENCE; Schema: thai; Owner: postgres
--

CREATE SEQUENCE thai.example_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE thai.example_id_seq OWNER TO postgres;

--
-- Name: example_id_seq; Type: SEQUENCE OWNED BY; Schema: thai; Owner: postgres
--

ALTER SEQUENCE thai.example_id_seq OWNED BY thai.example.id;


--
-- Name: item; Type: TABLE; Schema: thai; Owner: postgres
--

CREATE TABLE thai.item (
    id integer NOT NULL,
    set_id integer NOT NULL,
    symbol text NOT NULL,
    pronunciation text NOT NULL,
    meaning text NOT NULL,
    mnemonic text NOT NULL,
    emoji text,
    ipa text NOT NULL,
    audio_url text,
    tone text NOT NULL,
    consonant_class text,
    vowel_length text,
    frequency integer,
    tags text[],
    syllable_type text
);


ALTER TABLE thai.item OWNER TO postgres;

--
-- Name: item_id_seq; Type: SEQUENCE; Schema: thai; Owner: postgres
--

CREATE SEQUENCE thai.item_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE thai.item_id_seq OWNER TO postgres;

--
-- Name: item_id_seq; Type: SEQUENCE OWNED BY; Schema: thai; Owner: postgres
--

ALTER SEQUENCE thai.item_id_seq OWNED BY thai.item.id;


--
-- Name: progress; Type: TABLE; Schema: thai; Owner: postgres
--

CREATE TABLE thai.progress (
    id integer NOT NULL,
    user_id integer NOT NULL,
    item_id integer NOT NULL,
    completed boolean DEFAULT false NOT NULL,
    tone text
);


ALTER TABLE thai.progress OWNER TO postgres;

--
-- Name: progress_id_seq; Type: SEQUENCE; Schema: thai; Owner: postgres
--

CREATE SEQUENCE thai.progress_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE thai.progress_id_seq OWNER TO postgres;

--
-- Name: progress_id_seq; Type: SEQUENCE OWNED BY; Schema: thai; Owner: postgres
--

ALTER SEQUENCE thai.progress_id_seq OWNED BY thai.progress.id;


--
-- Name: quiz_answer; Type: TABLE; Schema: thai; Owner: postgres
--

CREATE TABLE thai.quiz_answer (
    id integer NOT NULL,
    quiz_session_id integer NOT NULL,
    item_id integer NOT NULL,
    selected_tone text NOT NULL,
    is_correct boolean DEFAULT false NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE thai.quiz_answer OWNER TO postgres;

--
-- Name: quiz_answer_id_seq; Type: SEQUENCE; Schema: thai; Owner: postgres
--

CREATE SEQUENCE thai.quiz_answer_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE thai.quiz_answer_id_seq OWNER TO postgres;

--
-- Name: quiz_answer_id_seq; Type: SEQUENCE OWNED BY; Schema: thai; Owner: postgres
--

ALTER SEQUENCE thai.quiz_answer_id_seq OWNED BY thai.quiz_answer.id;


--
-- Name: quiz_session; Type: TABLE; Schema: thai; Owner: postgres
--

CREATE TABLE thai.quiz_session (
    id integer NOT NULL,
    user_id integer NOT NULL,
    score integer DEFAULT 0 NOT NULL,
    total integer DEFAULT 0 NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE thai.quiz_session OWNER TO postgres;

--
-- Name: quiz_session_id_seq; Type: SEQUENCE; Schema: thai; Owner: postgres
--

CREATE SEQUENCE thai.quiz_session_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE thai.quiz_session_id_seq OWNER TO postgres;

--
-- Name: quiz_session_id_seq; Type: SEQUENCE OWNED BY; Schema: thai; Owner: postgres
--

ALTER SEQUENCE thai.quiz_session_id_seq OWNED BY thai.quiz_session.id;


--
-- Name: set; Type: TABLE; Schema: thai; Owner: postgres
--

CREATE TABLE thai.set (
    id integer NOT NULL,
    label text NOT NULL,
    category text,
    description text,
    difficulty integer,
    tone_focus text[]
);


ALTER TABLE thai.set OWNER TO postgres;

--
-- Name: set_id_seq; Type: SEQUENCE; Schema: thai; Owner: postgres
--

CREATE SEQUENCE thai.set_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE thai.set_id_seq OWNER TO postgres;

--
-- Name: set_id_seq; Type: SEQUENCE OWNED BY; Schema: thai; Owner: postgres
--

ALTER SEQUENCE thai.set_id_seq OWNED BY thai.set.id;


--
-- Name: tbl_user; Type: TABLE; Schema: thai; Owner: postgres
--

CREATE TABLE thai.tbl_user (
    id integer NOT NULL,
    username text NOT NULL,
    email text
);


ALTER TABLE thai.tbl_user OWNER TO postgres;

--
-- Name: User id; Type: DEFAULT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai."User" ALTER COLUMN id SET DEFAULT nextval('thai."User_id_seq"'::regclass);


--
-- Name: example id; Type: DEFAULT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.example ALTER COLUMN id SET DEFAULT nextval('thai.example_id_seq'::regclass);


--
-- Name: item id; Type: DEFAULT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.item ALTER COLUMN id SET DEFAULT nextval('thai.item_id_seq'::regclass);


--
-- Name: progress id; Type: DEFAULT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.progress ALTER COLUMN id SET DEFAULT nextval('thai.progress_id_seq'::regclass);


--
-- Name: quiz_answer id; Type: DEFAULT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.quiz_answer ALTER COLUMN id SET DEFAULT nextval('thai.quiz_answer_id_seq'::regclass);


--
-- Name: quiz_session id; Type: DEFAULT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.quiz_session ALTER COLUMN id SET DEFAULT nextval('thai.quiz_session_id_seq'::regclass);


--
-- Name: set id; Type: DEFAULT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.set ALTER COLUMN id SET DEFAULT nextval('thai.set_id_seq'::regclass);


--
-- Data for Name: User; Type: TABLE DATA; Schema: thai; Owner: postgres
--

COPY thai."User" (id, username, email) FROM stdin;
\.


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: thai; Owner: postgres
--

COPY thai._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
8c36f554-e4eb-4a62-95fd-9e5df9f236f3	446889b88fa3bd6403296d032747beb064ff5fbec85667570c489ccc4a685276	2025-03-24 06:25:29.143047+00	20250316165650_add_tone_fields	\N	\N	2025-03-24 06:25:28.692596+00	1
cb4622c9-824b-4182-9082-00e287402bf6	35d4bd570e7af858f9829b4f6dac55b56dabaaee08c659579e4a423be56796a8	2025-03-24 06:25:30.444483+00	20250320040837_init	\N	\N	2025-03-24 06:25:29.411598+00	1
2e26b738-d932-467c-9855-5b26fc8b8ad4	d16844d2ca1a0695ae6452979fe619c4f40b56189d9362c954fb7320d9b6b225	2025-03-24 06:25:31.219178+00	20250324055609_rename_tables_to_lowercase	\N	\N	2025-03-24 06:25:30.702821+00	1
5080b329-dae7-49fe-8d34-8c4b487e119b	122d743a0403e77ad7e0ed9447f5b8826f2fbdbc55612d936eff004dd13c2eec	2025-03-24 06:26:10.801638+00	20250324062544_rename_tables_to_lowercase	\N	\N	2025-03-24 06:26:10.391199+00	1
\.


--
-- Data for Name: example; Type: TABLE DATA; Schema: thai; Owner: postgres
--

COPY thai.example (id, item_id, thai, translation, emoji, audio_url, tone) FROM stdin;
\.


--
-- Data for Name: item; Type: TABLE DATA; Schema: thai; Owner: postgres
--

COPY thai.item (id, set_id, symbol, pronunciation, meaning, mnemonic, emoji, ipa, audio_url, tone, consonant_class, vowel_length, frequency, tags, syllable_type) FROM stdin;
\.


--
-- Data for Name: progress; Type: TABLE DATA; Schema: thai; Owner: postgres
--

COPY thai.progress (id, user_id, item_id, completed, tone) FROM stdin;
\.


--
-- Data for Name: quiz_answer; Type: TABLE DATA; Schema: thai; Owner: postgres
--

COPY thai.quiz_answer (id, quiz_session_id, item_id, selected_tone, is_correct, created_at) FROM stdin;
\.


--
-- Data for Name: quiz_session; Type: TABLE DATA; Schema: thai; Owner: postgres
--

COPY thai.quiz_session (id, user_id, score, total, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: set; Type: TABLE DATA; Schema: thai; Owner: postgres
--

COPY thai.set (id, label, category, description, difficulty, tone_focus) FROM stdin;
\.


--
-- Data for Name: tbl_user; Type: TABLE DATA; Schema: thai; Owner: postgres
--

COPY thai.tbl_user (id, username, email) FROM stdin;
\.


--
-- Name: User_id_seq; Type: SEQUENCE SET; Schema: thai; Owner: postgres
--

SELECT pg_catalog.setval('thai."User_id_seq"', 1, false);


--
-- Name: example_id_seq; Type: SEQUENCE SET; Schema: thai; Owner: postgres
--

SELECT pg_catalog.setval('thai.example_id_seq', 1, false);


--
-- Name: item_id_seq; Type: SEQUENCE SET; Schema: thai; Owner: postgres
--

SELECT pg_catalog.setval('thai.item_id_seq', 1, false);


--
-- Name: progress_id_seq; Type: SEQUENCE SET; Schema: thai; Owner: postgres
--

SELECT pg_catalog.setval('thai.progress_id_seq', 1, false);


--
-- Name: quiz_answer_id_seq; Type: SEQUENCE SET; Schema: thai; Owner: postgres
--

SELECT pg_catalog.setval('thai.quiz_answer_id_seq', 1, false);


--
-- Name: quiz_session_id_seq; Type: SEQUENCE SET; Schema: thai; Owner: postgres
--

SELECT pg_catalog.setval('thai.quiz_session_id_seq', 1, false);


--
-- Name: set_id_seq; Type: SEQUENCE SET; Schema: thai; Owner: postgres
--

SELECT pg_catalog.setval('thai.set_id_seq', 1, false);


--
-- Name: example Example_pkey; Type: CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.example
    ADD CONSTRAINT "Example_pkey" PRIMARY KEY (id);


--
-- Name: item Item_pkey; Type: CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.item
    ADD CONSTRAINT "Item_pkey" PRIMARY KEY (id);


--
-- Name: progress Progress_pkey; Type: CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.progress
    ADD CONSTRAINT "Progress_pkey" PRIMARY KEY (id);


--
-- Name: quiz_answer QuizAnswer_pkey; Type: CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.quiz_answer
    ADD CONSTRAINT "QuizAnswer_pkey" PRIMARY KEY (id);


--
-- Name: quiz_session QuizSession_pkey; Type: CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.quiz_session
    ADD CONSTRAINT "QuizSession_pkey" PRIMARY KEY (id);


--
-- Name: set Set_pkey; Type: CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.set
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

CREATE INDEX "Example_id_idx" ON thai.example USING btree (id);


--
-- Name: Item_id_idx; Type: INDEX; Schema: thai; Owner: postgres
--

CREATE INDEX "Item_id_idx" ON thai.item USING btree (id);


--
-- Name: Progress_user_id_item_id_idx; Type: INDEX; Schema: thai; Owner: postgres
--

CREATE INDEX "Progress_user_id_item_id_idx" ON thai.progress USING btree (user_id, item_id);


--
-- Name: QuizAnswer_quiz_session_id_item_id_idx; Type: INDEX; Schema: thai; Owner: postgres
--

CREATE INDEX "QuizAnswer_quiz_session_id_item_id_idx" ON thai.quiz_answer USING btree (quiz_session_id, item_id);


--
-- Name: QuizSession_user_id_idx; Type: INDEX; Schema: thai; Owner: postgres
--

CREATE INDEX "QuizSession_user_id_idx" ON thai.quiz_session USING btree (user_id);


--
-- Name: Set_id_idx; Type: INDEX; Schema: thai; Owner: postgres
--

CREATE INDEX "Set_id_idx" ON thai.set USING btree (id);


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
-- Name: idx_progress_user_id_item_id; Type: INDEX; Schema: thai; Owner: postgres
--

CREATE INDEX idx_progress_user_id_item_id ON thai.progress USING btree (user_id, item_id);


--
-- Name: idx_quiz_answer_quiz_session_id_item_id; Type: INDEX; Schema: thai; Owner: postgres
--

CREATE INDEX idx_quiz_answer_quiz_session_id_item_id ON thai.quiz_answer USING btree (quiz_session_id, item_id);


--
-- Name: idx_quiz_session_user_id; Type: INDEX; Schema: thai; Owner: postgres
--

CREATE INDEX idx_quiz_session_user_id ON thai.quiz_session USING btree (user_id);


--
-- Name: example Example_item_id_fkey; Type: FK CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.example
    ADD CONSTRAINT "Example_item_id_fkey" FOREIGN KEY (item_id) REFERENCES thai.item(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: item Item_set_id_fkey; Type: FK CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.item
    ADD CONSTRAINT "Item_set_id_fkey" FOREIGN KEY (set_id) REFERENCES thai.set(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: progress Progress_item_id_fkey; Type: FK CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.progress
    ADD CONSTRAINT "Progress_item_id_fkey" FOREIGN KEY (item_id) REFERENCES thai.item(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: progress Progress_user_id_fkey; Type: FK CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.progress
    ADD CONSTRAINT "Progress_user_id_fkey" FOREIGN KEY (user_id) REFERENCES thai."User"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: quiz_answer QuizAnswer_item_id_fkey; Type: FK CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.quiz_answer
    ADD CONSTRAINT "QuizAnswer_item_id_fkey" FOREIGN KEY (item_id) REFERENCES thai.item(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: quiz_answer QuizAnswer_quiz_session_id_fkey; Type: FK CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.quiz_answer
    ADD CONSTRAINT "QuizAnswer_quiz_session_id_fkey" FOREIGN KEY (quiz_session_id) REFERENCES thai.quiz_session(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: quiz_session QuizSession_user_id_fkey; Type: FK CONSTRAINT; Schema: thai; Owner: postgres
--

ALTER TABLE ONLY thai.quiz_session
    ADD CONSTRAINT "QuizSession_user_id_fkey" FOREIGN KEY (user_id) REFERENCES thai."User"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- PostgreSQL database dump complete
--

