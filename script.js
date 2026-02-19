// English Dictionary App - JavaScript

class DictionaryApp {
    constructor() {
        this.initElements();
        this.initializeEventListeners();
        this.loadFromLocalStorage();
        this.dictionary = this.buildDictionary();
    }

    initElements() {
        this.searchInput = document.getElementById('searchInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.voiceBtn = document.getElementById('voiceBtn');
        this.suggestionsDropdown = document.getElementById('suggestionsDropdown');
        this.wordCard = document.getElementById('wordCard');
        this.errorMessage = document.getElementById('errorMessage');
        this.loadingSpinner = document.getElementById('loadingSpinner');
        this.welcomeScreen = document.getElementById('welcomeScreen');
        this.audioBtn = document.getElementById('audioBtn');
        this.favoriteBtn = document.getElementById('favoriteBtn');
        this.shareBtn = document.getElementById('shareBtn');
        this.recentWordsList = document.getElementById('recentWordsList');
        this.favoriteWordsList = document.getElementById('favoriteWordsList');
        this.meaningsContainer = document.getElementById('meaningsContainer');
        this.wordTitle = document.getElementById('wordTitle');
        this.pronunciation = document.getElementById('pronunciation');
        this.recentWords = [];
        this.favoriteWords = [];
        this.currentWord = null;
    }

    initializeEventListeners() {
        this.searchBtn.addEventListener('click', () => this.searchWord());
        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.searchWord();
        });
        this.searchInput.addEventListener('input', (e) => this.showSuggestions(e.target.value));
        this.voiceBtn.addEventListener('click', () => this.startVoiceSearch());
        this.audioBtn.addEventListener('click', () => this.playAudio());
        this.favoriteBtn.addEventListener('click', () => this.toggleFavorite());
        this.shareBtn.addEventListener('click', () => this.shareWord());
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-box')) {
                this.suggestionsDropdown.classList.remove('active');
            }
        });
    }

    buildDictionary() {
        return {
            "hello": {
                word: "hello",
                pronunciation: "/həˈloʊ/",
                partOfSpeech: "interjection, noun",
                definitions: [
                    {
                        meaning: "Used as a greeting or to begin a conversation",
                        example: "Hello! How are you?",
                        synonyms: ["hi", "greetings", "hey"]
                    },
                    {
                        meaning: "A word or sign used to begin a conversation",
                        example: "He gave a friendly hello.",
                        synonyms: ["greeting", "salutation"]
                    }
                ],
                etymology: "From the expression 'hallo' or 'holla', used to attract attention. The modern form developed from nautical communications.",
                antonyms: ["goodbye", "farewell"],
                variants: ["hallo", "hullo"],
                categories: ["greeting", "communication"],
                audioUrl: "https://api.dictionaryapi.dev/media/pronunciations/en/hello-us.mp3"
            },
            "beautiful": {
                word: "beautiful",
                pronunciation: "/ˈbjuː.tə.fəl/",
                partOfSpeech: "adjective",
                definitions: [
                    {
                        meaning: "Pleasing the senses or mind aesthetically",
                        example: "She wore a beautiful dress to the event.",
                        synonyms: ["pretty", "lovely", "stunning", "gorgeous"]
                    },
                    {
                        meaning: "Of a very high standard; excellent",
                        example: "That was a beautiful performance.",
                        synonyms: ["excellent", "wonderful", "magnificent"]
                    }
                ],
                etymology: "From Middle English beaufé, from Old French bel (beautiful) + -ty suffix. Related to Latin bellus (handsome, pretty).",
                antonyms: ["ugly", "hideous", "plain", "unattractive"],
                variants: ["beautify", "beauty", "beautifully"],
                categories: ["appearance", "aesthetics", "adjectives"],
                audioUrl: "https://api.dictionaryapi.dev/media/pronunciations/en/beautiful-us.mp3"
            },
            "serendipity": {
                word: "serendipity",
                pronunciation: "/ˌser.ənˈdɪp.ə.ti/",
                partOfSpeech: "noun",
                definitions: [
                    {
                        meaning: "The occurrence of events by chance in a happy or beneficial way",
                        example: "It was pure serendipity that we met at the coffee shop.",
                        synonyms: ["luck", "chance", "fortune", "coincidence"]
                    },
                    {
                        meaning: "The faculty of making fortunate discoveries by accident",
                        example: "Serendipity played a role in the scientist's breakthrough.",
                        synonyms: ["fortuity", "providence"]
                    }
                ],
                etymology: "Coined by Horace Walpole in 1754, based on 'Serendip', an old name for Sri Lanka, and the Persian fairy tale 'The Three Princes of Serendip'.",
                antonyms: ["misfortune", "bad luck", "disaster"],
                variants: ["serendipitous", "serendipitously"],
                categories: ["luck", "chance", "nouns"],
                audioUrl: "https://api.dictionaryapi.dev/media/pronunciations/en/serendipity-us.mp3"
            },
            "eloquent": {
                word: "eloquent",
                pronunciation: "/ˈel.ə.kwənt/",
                partOfSpeech: "adjective",
                definitions: [
                    {
                        meaning: "Fluent or persuasive in speaking or writing",
                        example: "She gave an eloquent speech that moved the audience.",
                        synonyms: ["articulate", "fluent", "expressive", "persuasive"]
                    },
                    {
                        meaning: "Clearly expressing a feeling or meaning",
                        example: "His silence was more eloquent than words.",
                        synonyms: ["meaningful", "expressive", "suggestive"]
                    }
                ],
                etymology: "From Old French eloquent, from Latin eloquens, from eloqui (to speak out), from e- (out) + loqui (to speak).",
                antonyms: ["inarticulate", "silent", "quiet", "inexpressive"],
                variants: ["eloquence", "eloquently"],
                categories: ["communication", "speech", "descriptive"],
                audioUrl: "https://api.dictionaryapi.dev/media/pronunciations/en/eloquent-us.mp3"
            },
            "ephemeral": {
                word: "ephemeral",
                pronunciation: "/ɪˈfem.ə.rəl/",
                partOfSpeech: "adjective",
                definitions: [
                    {
                        meaning: "Lasting for a very short time",
                        example: "The beauty of cherry blossoms is ephemeral.",
                        synonyms: ["temporary", "fleeting", "transient", "short-lived"]
                    },
                    {
                        meaning: "(of a plant) having a life cycle completed in a very short time",
                        example: "Ephemeral plants bloom quickly during rainy seasons.",
                        synonyms: ["temporary", "brief"]
                    }
                ],
                etymology: "From Greek ephemeros (lasting only a day), from epi (upon) + hemera (day).",
                antonyms: ["permanent", "eternal", "lasting", "enduring"],
                variants: ["ephemerally", "ephemeralness"],
                categories: ["time", "duration", "descriptive"],
                audioUrl: "https://api.dictionaryapi.dev/media/pronunciations/en/ephemeral-us.mp3"
            },
            "labyrinth": {
                word: "labyrinth",
                pronunciation: "/ˈlæb.ə.rɪnθ/",
                partOfSpeech: "noun",
                definitions: [
                    {
                        meaning: "A complicated irregular network of passages or paths",
                        example: "We got lost in the labyrinth of city streets.",
                        synonyms: ["maze", "network", "passage", "tangle"]
                    },
                    {
                        meaning: "Excessive complexity; a confusing state",
                        example: "The legal system is a labyrinth of complicated rules.",
                        synonyms: ["complexity", "tangle", "confusion"]
                    }
                ],
                etymology: "From Greek labyrinthos, possibly related to labris (labrys, a double-headed axe), or from Minoan language.",
                antonyms: ["clarity", "simplicity", "straightness"],
                variants: ["labyrinthine", "labyrinthian"],
                categories: ["structure", "places", "confusion"],
                audioUrl: "https://api.dictionaryapi.dev/media/pronunciations/en/labyrinth-us.mp3"
            },
            "serenity": {
                word: "serenity",
                pronunciation: "/səˈren.ə.ti/",
                partOfSpeech: "noun",
                definitions: [
                    {
                        meaning: "The state of being calm, peaceful, and untroubled",
                        example: "She found serenity in yoga and meditation.",
                        synonyms: ["peace", "calmness", "tranquility", "composure"]
                    },
                    {
                        meaning: "A title of respect given to some monarchs and high officials",
                        example: "His Serene Majesty requested an audience.",
                        synonyms: ["highness", "majesty"]
                    }
                ],
                etymology: "From Latin serenitas, from serenus (clear, fair weather, calm, peaceful).",
                antonyms: ["chaos", "disorder", "turmoil", "agitation"],
                variants: ["serene", "serenely"],
                categories: ["peace", "emotions", "nouns"],
                audioUrl: "https://api.dictionaryapi.dev/media/pronunciations/en/serenity-us.mp3"
            },
            "ubiquitous": {
                word: "ubiquitous",
                pronunciation: "/juːˈbɪk.wə.təs/",
                partOfSpeech: "adjective",
                definitions: [
                    {
                        meaning: "Present, appearing, or found everywhere",
                        example: "Smartphones are now ubiquitous in society.",
                        synonyms: ["omnipresent", "universal", "pervasive", "everywhere"]
                    },
                    {
                        meaning: "Seeming to be everywhere at once",
                        example: "The leader's influence became ubiquitous.",
                        synonyms: ["widespread", "pervasive"]
                    }
                ],
                etymology: "From Latin ubique (everywhere) + -ous suffix. From ubi (where) + que (ever).",
                antonyms: ["rare", "scarce", "localized", "limited"],
                variants: ["ubiquity", "ubiquitously"],
                categories: ["presence", "frequency", "descriptive"],
                audioUrl: "https://api.dictionaryapi.dev/media/pronunciations/en/ubiquitous-us.mp3"
            },
            "pragmatic": {
                word: "pragmatic",
                pronunciation: "/præɡˈmæt.ɪk/",
                partOfSpeech: "adjective",
                definitions: [
                    {
                        meaning: "Dealing with things in a practical, realistic way",
                        example: "He took a pragmatic approach to solving the problem.",
                        synonyms: ["practical", "realistic", "matter-of-fact", "sensible"]
                    },
                    {
                        meaning: "Relating to the affairs of a state or community",
                        example: "Pragmatic diplomacy often solves international conflicts.",
                        synonyms: ["practical", "political"]
                    }
                ],
                etymology: "From Greek pragmatikos (relating to facts or deeds), from pragma (deed, fact), from prassein (to do, to act).",
                antonyms: ["idealistic", "impractical", "theoretical"],
                variants: ["pragmatism", "pragmatically", "pragmatist"],
                categories: ["philosophy", "approach", "adjectives"],
                audioUrl: "https://api.dictionaryapi.dev/media/pronunciations/en/pragmatic-us.mp3"
            },
            "melancholy": {
                word: "melancholy",
                pronunciation: "/ˈmel.ən.kɑː.li/",
                partOfSpeech: "adjective, noun",
                definitions: [
                    {
                        meaning: "A feeling of pensive sadness, typically with no obvious cause",
                        example: "She felt a wave of melancholy wash over her.",
                        synonyms: ["sadness", "gloom", "despondency", "sorrow"]
                    },
                    {
                        meaning: "Thoughtfully sad; pensive",
                        example: "The melancholy music resonated with his emotions.",
                        synonyms: ["sad", "sorrowful", "gloomy", "pensive"]
                    }
                ],
                etymology: "From Old French melancolie, from Medieval Latin melancholia, from Greek melankholiia (black bile), from melas (black) + khole (bile).",
                antonyms: ["happiness", "joy", "cheerfulness", "excitement"],
                variants: ["melancholic", "melancholically"],
                categories: ["emotions", "sadness", "feelings"],
                audioUrl: "https://api.dictionaryapi.dev/media/pronunciations/en/melancholy-us.mp3"
            },
            "nostalgia": {
                word: "nostalgia",
                pronunciation: "/nɑːˈstæl.dʒə/",
                partOfSpeech: "noun",
                definitions: [
                    {
                        meaning: "A sentimental longing for the past, typically with an idealized view",
                        example: "She felt nostalgia when looking at old photos.",
                        synonyms: ["sentimentality", "longing", "yearning", "homesickness"]
                    },
                    {
                        meaning: "Something that evokes a longing for the past",
                        example: "That song is pure nostalgia for the 80s.",
                        synonyms: ["memory", "reminiscence"]
                    }
                ],
                etymology: "From German Nostalgie, coined in 1688 by Swiss medical student Johannes Hofer. Combines Greek nostos (homecoming) + algos (pain).",
                antonyms: ["anticipation", "modernity", "newness"],
                variants: ["nostalgic", "nostalgically"],
                categories: ["emotions", "memory", "feelings"],
                audioUrl: "https://api.dictionaryapi.dev/media/pronunciations/en/nostalgia-us.mp3"
            },
            "ambiguous": {
                word: "ambiguous",
                pronunciation: "/æmˈbɪɡ.ju.əs/",
                partOfSpeech: "adjective",
                definitions: [
                    {
                        meaning: "Having more than one possible meaning or interpretation",
                        example: "The statement was ambiguous and caused confusion.",
                        synonyms: ["unclear", "vague", "ambivalent", "equivocal"]
                    },
                    {
                        meaning: "Open to multiple interpretations; uncertain",
                        example: "The ending of the movie was intentionally ambiguous.",
                        synonyms: ["unclear", "unclear", "equivocal", "undecided"]
                    }
                ],
                etymology: "From Latin ambiguus (doubtful, uncertain), from ambigere (to waver), from ambi- (both) + agere (to drive).",
                antonyms: ["clear", "unambiguous", "definite", "explicit"],
                variants: ["ambiguously", "ambiguity"],
                categories: ["meaning", "clarity", "adjectives"],
                audioUrl: "https://api.dictionaryapi.dev/media/pronunciations/en/ambiguous-us.mp3"
            },
            "benevolent": {
                word: "benevolent",
                pronunciation: "/bəˈnev.ə.lənt/",
                partOfSpeech: "adjective",
                definitions: [
                    {
                        meaning: "Well-meaning and kindly; showing goodwill",
                        example: "The benevolent teacher helped all her students.",
                        synonyms: ["kind", "generous", "charitable", "compassionate"]
                    },
                    {
                        meaning: "Charitable; philanthropic",
                        example: "He donated to benevolent organizations.",
                        synonyms: ["charitable", "altruistic", "philanthropic"]
                    }
                ],
                etymology: "From Latin benevolens, from bene (well) + volens (wishing), from velle (to wish).",
                antonyms: ["malevolent", "cruel", "unkind", "selfish"],
                variants: ["benevolence", "benevolently"],
                categories: ["character", "kindness", "adjectives"],
                audioUrl: "https://api.dictionaryapi.dev/media/pronunciations/en/benevolent-us.mp3"
            },
            "candid": {
                word: "candid",
                pronunciation: "/ˈkæn.dɪd/",
                partOfSpeech: "adjective",
                definitions: [
                    {
                        meaning: "Truthful and straightforward; frank",
                        example: "He gave a candid opinion about the project.",
                        synonyms: ["honest", "frank", "truthful", "straightforward"]
                    },
                    {
                        meaning: "(of a photograph) taken informally without the subject being aware",
                        example: "Candid shots often show the most genuine expressions.",
                        synonyms: ["unposed", "informal", "natural"]
                    }
                ],
                etymology: "From Latin candidus (white, pure, sincere), from candere (to shine, to be white).",
                antonyms: ["dishonest", "evasive", "deceptive", "false"],
                variants: ["candidly", "candor", "candidness"],
                categories: ["honesty", "truthfulness", "adjectives"],
                audioUrl: "https://api.dictionaryapi.dev/media/pronunciations/en/candid-us.mp3"
            },
            "catalyst": {
                word: "catalyst",
                pronunciation: "/ˈkæt.ə.lɪst/",
                partOfSpeech: "noun",
                definitions: [
                    {
                        meaning: "A substance that initiates or speeds up a chemical reaction",
                        example: "The enzyme acts as a catalyst in the reaction.",
                        synonyms: ["facilitator", "agent", "activator"]
                    },
                    {
                        meaning: "A person or thing that precipitates an event or change",
                        example: "She was the catalyst for the team's success.",
                        synonyms: ["trigger", "cause", "stimulus", "impetus"]
                    }
                ],
                etymology: "From Greek katalysis (dissolution), from katalyein (to dissolve), from kata- (down) + lyein (to loosen).",
                antonyms: ["inhibitor", "suppressant"],
                variants: ["catalytic", "catalyze"],
                categories: ["chemistry", "change", "nouns"],
                audioUrl: "https://api.dictionaryapi.dev/media/pronunciations/en/catalyst-us.mp3"
            },
            "diligent": {
                word: "diligent",
                pronunciation: "/ˈdɪl.ɪ.dʒənt/",
                partOfSpeech: "adjective",
                definitions: [
                    {
                        meaning: "Having or showing care in one's work or duties",
                        example: "Her diligent effort resulted in excellent grades.",
                        synonyms: ["careful", "conscientious", "hardworking", "industrious"]
                    },
                    {
                        meaning: "Persevering in doing something",
                        example: "He was diligent in his research.",
                        synonyms: ["persistent", "dedicated", "industrious", "assiduous"]
                    }
                ],
                etymology: "From Old French diligent, from Latin diligens (careful, attentive), from diligere (to value, care for).",
                antonyms: ["negligent", "careless", "lazy", "indolent"],
                variants: ["diligence", "diligently"],
                categories: ["work", "effort", "character"],
                audioUrl: "https://api.dictionaryapi.dev/media/pronunciations/en/diligent-us.mp3"
            }
        };
    }

    searchWord() {
        const searchTerm = this.searchInput.value.trim().toLowerCase();
        
        if (!searchTerm) {
            this.errorMessage.textContent = "Please enter a word to search.";
            this.errorMessage.classList.add('show');
            return;
        }

        this.loadingSpinner.classList.add('show');
        this.wordCard.classList.add('hidden');
        this.suggestionsDropdown.classList.remove('active');
        this.errorMessage.classList.remove('show');

        setTimeout(() => {
            const wordData = this.dictionary[searchTerm];
            
            if (wordData) {
                this.displayWord(wordData);
                this.addToRecentWords(searchTerm);
                this.currentWord = wordData;
            } else {
                this.loadingSpinner.classList.remove('show');
                this.errorMessage.textContent = `Sorry, we couldn't find the word "${searchTerm}". Try a different word!`;
                this.errorMessage.classList.add('show');
                this.currentWord = null;
            }
        }, 500);
    }

    displayWord(wordData) {
        this.loadingSpinner.classList.remove('show');
        this.welcomeScreen.style.display = 'none';
        this.wordCard.classList.remove('hidden');

        // Update word title and pronunciation
        this.wordTitle.textContent = wordData.word;
        this.pronunciation.textContent = wordData.pronunciation;

        // Update favorite button state
        this.updateFavoriteButton();

        // Clear previous meanings
        this.meaningsContainer.innerHTML = '';

        // Display meanings
        const meanings = this.parseMeanings(wordData);
        meanings.forEach(meaning => {
            this.meaningsContainer.appendChild(meaning);
        });

        // Display etymology
        if (wordData.etymology) {
            this.displaySection('etymologySection', 'etymologyText', wordData.etymology);
        }

        // Display antonyms
        if (wordData.antonyms && wordData.antonyms.length > 0) {
            this.displayWordTags('antonymsSection', 'antonymsList', wordData.antonyms);
        }

        // Display similar words
        if (wordData.definitions && wordData.definitions[0].synonyms) {
            const allSynonyms = [...new Set(wordData.definitions.flatMap(d => d.synonyms || []))];
            if (allSynonyms.length > 0) {
                this.displayWordTags('similarWordsSection', 'similarWordsList', allSynonyms);
            }
        }

        // Display variants
        if (wordData.variants && wordData.variants.length > 0) {
            this.displayWordTags('variantsSection', 'variantsList', wordData.variants);
        }

        // Display categories
        if (wordData.categories && wordData.categories.length > 0) {
            this.displayCategories('categoriesSection', 'categoriesList', wordData.categories);
        }

        // Scroll to word card
        this.wordCard.scrollIntoView({ behavior: 'smooth' });
    }

    parseMeanings(wordData) {
        const parser = new DOMParser();
        const meanings = [];

        // Get unique parts of speech
        const pos = wordData.partOfSpeech;
        const meaningBlock = document.createElement('div');
        meaningBlock.className = 'meaning-block';

        // Part of speech header
        const posDiv = document.createElement('div');
        posDiv.className = 'part-of-speech';
        posDiv.innerHTML = `
            <span class="pos-label">${pos}</span>
            <div class="pos-divider"></div>
        `;
        meaningBlock.appendChild(posDiv);

        // Definitions
        const definitionGroup = document.createElement('div');
        definitionGroup.className = 'definition-group';

        const definitionTitle = document.createElement('div');
        definitionTitle.className = 'definition-title';
        definitionTitle.textContent = 'Meanings';
        definitionGroup.appendChild(definitionTitle);

        const definitionList = document.createElement('ul');
        definitionList.className = 'definition-list';

        wordData.definitions.forEach(def => {
            const listItem = document.createElement('li');
            listItem.className = 'definition-item';
            
            let html = `<strong>${def.meaning}</strong>`;
            if (def.example) {
                html += `<div class="definition-example">${def.example}</div>`;
            }
            
            listItem.innerHTML = html;
            definitionList.appendChild(listItem);
        });

        definitionGroup.appendChild(definitionList);
        meaningBlock.appendChild(definitionGroup);
        meanings.push(meaningBlock);

        return meanings;
    }

    displaySection(sectionId, contentId, content) {
        const section = document.getElementById(sectionId);
        const contentElement = document.getElementById(contentId);
        contentElement.textContent = content;
        section.classList.remove('hidden');
    }

    displayWordTags(sectionId, listId, words) {
        const section = document.getElementById(sectionId);
        const list = document.getElementById(listId);
        list.innerHTML = '';

        words.forEach(word => {
            const tag = document.createElement('span');
            tag.className = 'word-tag';
            tag.textContent = word;
            tag.addEventListener('click', () => {
                this.searchInput.value = word;
                this.searchWord();
            });
            list.appendChild(tag);
        });

        section.classList.remove('hidden');
    }

    displayCategories(sectionId, listId, categories) {
        const section = document.getElementById(sectionId);
        const list = document.getElementById(listId);
        list.innerHTML = '';

        categories.forEach(cat => {
            const tag = document.createElement('span');
            tag.className = 'category-tag';
            tag.textContent = cat;
            list.appendChild(tag);
        });

        section.classList.remove('hidden');
    }

    showSuggestions(searchTerm) {
        const dropdown = this.suggestionsDropdown;
        
        if (!searchTerm) {
            dropdown.classList.remove('active');
            return;
        }

        const suggestions = Object.keys(this.dictionary).filter(word =>
            word.toLowerCase().startsWith(searchTerm.toLowerCase())
        ).slice(0, 8);

        if (suggestions.length === 0) {
            dropdown.classList.remove('active');
            return;
        }

        dropdown.innerHTML = '';
        suggestions.forEach(suggestion => {
            const item = document.createElement('div');
            item.className = 'suggestion-item';
            item.textContent = suggestion;
            item.addEventListener('click', () => {
                this.searchInput.value = suggestion;
                this.searchWord();
            });
            dropdown.appendChild(item);
        });

        dropdown.classList.add('active');
    }

    addToRecentWords(word) {
        this.recentWords = this.recentWords.filter(w => w !== word);
        this.recentWords.unshift(word);
        if (this.recentWords.length > 10) {
            this.recentWords.pop();
        }
        this.updateRecentWordsList();
        this.saveToLocalStorage();
    }

    updateRecentWordsList() {
        this.recentWordsList.innerHTML = '';
        this.recentWords.forEach(word => {
            const li = document.createElement('li');
            li.textContent = word;
            li.addEventListener('click', () => {
                this.searchInput.value = word;
                this.searchWord();
            });
            this.recentWordsList.appendChild(li);
        });
    }

    toggleFavorite() {
        if (!this.currentWord) return;

        const word = this.currentWord.word;
        const index = this.favoriteWords.indexOf(word);

        if (index > -1) {
            this.favoriteWords.splice(index, 1);
        } else {
            this.favoriteWords.unshift(word);
        }

        this.updateFavoriteButton();
        this.updateFavoriteWordsList();
        this.saveToLocalStorage();
    }

    updateFavoriteButton() {
        if (!this.currentWord) return;

        const isFavorite = this.favoriteWords.includes(this.currentWord.word);
        if (isFavorite) {
            this.favoriteBtn.classList.add('active');
        } else {
            this.favoriteBtn.classList.remove('active');
        }
    }

    updateFavoriteWordsList() {
        this.favoriteWordsList.innerHTML = '';
        this.favoriteWords.forEach(word => {
            const li = document.createElement('li');
            li.textContent = word;
            li.addEventListener('click', () => {
                this.searchInput.value = word;
                this.searchWord();
            });
            this.favoriteWordsList.appendChild(li);
        });
    }

    playAudio() {
        if (!this.currentWord || !this.currentWord.audioUrl) {
            // Fallback: Use Web Speech API
            this.speakWord(this.currentWord.word);
            return;
        }

        // Try to play from URL
        const audio = new Audio(this.currentWord.audioUrl);
        audio.play().catch(() => {
            // Fallback to speech synthesis
            this.speakWord(this.currentWord.word);
        });
    }

    speakWord(word) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(word);
            utterance.rate = 0.9;
            window.speechSynthesis.speak(utterance);
        } else {
            alert('Speech synthesis not supported in your browser.');
        }
    }

    shareWord() {
        if (!this.currentWord) return;

        const text = `Check out the definition of "${this.currentWord.word}" on Dictionary App!\n\n${this.currentWord.definitions[0].meaning}`;

        if (navigator.share) {
            navigator.share({
                title: this.currentWord.word,
                text: text
            }).catch(err => console.log('Share failed:', err));
        } else {
            // Fallback: Copy to clipboard
            navigator.clipboard.writeText(text).then(() => {
                alert('Word definition copied to clipboard!');
            }).catch(err => {
                alert('Could not share the word.');
            });
        }
    }

    startVoiceSearch() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        
        if (!SpeechRecognition) {
            alert('Speech Recognition not supported in your browser.');
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.start();
        this.voiceBtn.style.opacity = '0.5';

        recognition.onresult = (event) => {
            let transcript = '';
            for (let i = event.resultIndex; i < event.results.length; i++) {
                transcript += event.results[i][0].transcript;
            }
            this.searchInput.value = transcript.toLowerCase();
            this.searchWord();
            this.voiceBtn.style.opacity = '1';
        };

        recognition.onerror = (event) => {
            console.error('Voice search error:', event.error);
            this.voiceBtn.style.opacity = '1';
        };

        recognition.onend = () => {
            this.voiceBtn.style.opacity = '1';
        };
    }

    saveToLocalStorage() {
        localStorage.setItem('recentWords', JSON.stringify(this.recentWords));
        localStorage.setItem('favoriteWords', JSON.stringify(this.favoriteWords));
    }

    loadFromLocalStorage() {
        const recent = localStorage.getItem('recentWords');
        const favorites = localStorage.getItem('favoriteWords');

        if (recent) {
            this.recentWords = JSON.parse(recent);
            this.updateRecentWordsList();
        }

        if (favorites) {
            this.favoriteWords = JSON.parse(favorites);
            this.updateFavoriteWordsList();
        }
    }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new DictionaryApp();
});
