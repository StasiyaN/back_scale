
        // Полные данные теста на разных языках (21 вопрос)
        const testData = {
            ru: {
                title: "Тест на депрессию по шкале Бека",
                submit: "Получить результат",
                next: "Далее",
                prev: "Назад",
                question: "Вопрос",
                of: "из",
                questions: [
                    {
                        text: "Настроение",
                        options: [
                            "Я не чувствую себя расстроенным",
                            "Я расстроен",
                            "Я все время расстроен и не могу от этого отключиться",
                            "Я настолько расстроен и несчастлив, что не могу это выдержать"
                        ]
                    },
                    {
                        text: "Пессимизм",
                        options: [
                            "Я не испытываю разочарования в своем будущем",
                            "Я испытываю разочарование в будущем",
                            "Я чувствую, что мне нечего ждать в будущем",
                            "Я чувствую, что будущее безнадежно и поворота к лучшему быть не может"
                        ]
                    },
                    {
                        text: "Чувство несостоятельности",
                        options: [
                            "Я не чувствую себя неудачником",
                            "Я чувствую, что терпел больше неудач, чем другие люди",
                            "Когда я оглядываюсь на свою жизнь, я вижу в ней много неудач",
                            "Я чувствую, что как личность я - полный неудачник"
                        ]
                    },
                    {
                        text: "Неудовлетворенность",
                        options: [
                            "Я получаю столько же удовлетворения от жизни, как раньше",
                            "Я не получаю столько же удовлетворения от жизни, как раньше",
                            "Я больше не получаю удовлетворения ни от чего",
                            "Я полностью не удовлетворен жизнью и мне все надоело"
                        ]
                    },
                    {
                        text: "Чувство вины",
                        options: [
                            "Я не чувствую себя в чем-нибудь виноватым",
                            "Достаточно часто я чувствую себя виноватым",
                            "Большую часть времени я чувствую себя виноватым",
                            "Я постоянно испытываю чувство вины"
                        ]
                    },
                    {
                        text: "Ощущение наказания",
                        options: [
                            "Я не чувствую, что могу быть наказанным за что-либо",
                            "Я чувствую, что могу быть наказан",
                            "Я ожидаю, что могу быть наказан",
                            "Я чувствую, что уже наказан"
                        ]
                    },
                    {
                        text: "Самооценка",
                        options: [
                            "Я не разочарован в себе",
                            "Я разочарован в себе",
                            "Я себе противен",
                            "Я себя ненавижу"
                        ]
                    },
                    {
                        text: "Самокритика",
                        options: [
                            "Я знаю, что не хуже других",
                            "Я критикую себя за ошибки и слабости",
                            "Я все время виню себя за свои поступки",
                            "Я виню себя во всем плохом, что происходит"
                        ]
                    },
                    {
                        text: "Суицидальные мысли",
                        options: [
                            "У меня никогда не было мыслей о самоубийстве",
                            "Ко мне приходят мысли о самоубийстве, но я не буду их осуществлять",
                            "Я хотел бы убить себя",
                            "Я бы убил себя, если бы представилась возможность"
                        ]
                    },
                    {
                        text: "Слезливость",
                        options: [
                            "Я плачу не больше, чем обычно",
                            "Сейчас я плачу больше, чем раньше",
                            "Теперь я все время плачу",
                            "Раньше я мог плакать, а сейчас не могу, даже когда хочется"
                        ]
                    },
                    {
                        text: "Раздражительность",
                        options: [
                            "Сейчас я раздражаюсь не больше, чем обычно",
                            "Я более легко раздражаюсь, чем раньше",
                            "Теперь я постоянно чувствую раздражение",
                            "Я стал безразличен к вещам, которые меня раньше раздражали"
                        ]
                    },
                    {
                        text: "Социальный интерес",
                        options: [
                            "Я не утратил интереса к другим людям",
                            "Я меньше интересуюсь другими людьми, чем раньше",
                            "Я почти потерял интерес к другим людям",
                            "Я полностью утратил интерес к другим людям"
                        ]
                    },
                    {
                        text: "Принятие решений",
                        options: [
                            "Я откладываю принятие решений иногда, как и раньше",
                            "Я чаще, чем раньше, откладываю принятие решений",
                            "Мне труднее принимать решения, чем раньше",
                            "Я больше не могу принимать решения"
                        ]
                    },
                    {
                        text: "Внешний вид",
                        options: [
                            "Я выгляжу так же, как и раньше",
                            "Я выгляжу старым и непривлекательным",
                            "Я считаю, что в моей внешности произошли необратимые изменения, делающие меня непривлекательным",
                            "Я чувствую, что выгляжу безобразно"
                        ]
                    },
                    {
                        text: "Работоспособность",
                        options: [
                            "Я могу работать так же хорошо, как и раньше",
                            "Мне необходимо дополнительное усилие, чтобы начать делать что-нибудь",
                            "Я с большим трудом заставляю себя делать что-либо",
                            "Я совсем не могу выполнять никакую работу"
                        ]
                    },
                    {
                        text: "Сон",
                        options: [
                            "Я сплю так же хорошо, как и раньше",
                            "Сейчас я сплю хуже, чем раньше",
                            "Я просыпаюсь на 1-2 часа раньше, и мне трудно заснуть опять",
                            "Я просыпаюсь на несколько часов раньше обычного и не могу заснуть"
                        ]
                    },
                    {
                        text: "Утомляемость",
                        options: [
                            "Я устаю не больше, чем обычно",
                            "Теперь я устаю быстрее, чем раньше",
                            "Я устаю почти от всего, что я делаю",
                            "Я не могу ничего делать из-за усталости"
                        ]
                    },
                    {
                        text: "Аппетит",
                        options: [
                            "Мой аппетит не хуже, чем обычно",
                            "Мой аппетит стал хуже, чем раньше",
                            "Мой аппетит теперь значительно хуже",
                            "У меня вообще нет аппетита"
                        ]
                    },
                    {
                        text: "Потеря веса",
                        options: [
                            "В последнее время я не похудел или потеря веса незначительна",
                            "Я потерял более 2 кг",
                            "Я потерял более 5 кг",
                            "Я потерял более 7 кг"
                        ]
                    },
                    {
                        text: "Озабоченность здоровьем",
                        options: [
                            "Я беспокоюсь о своем здоровье не больше, чем обычно",
                            "Меня тревожат проблемы моего физического здоровья, такие как боли, расстройство желудка, запоры и т.д.",
                            "Я очень обеспокоен своим физическим состоянием, и мне трудно думать о чем-либо другом",
                            "Я настолько обеспокоен своим физическим состоянием, что вообще не могу думать ни о чем другом"
                        ]
                    },
                    {
                        text: "Либидо",
                        options: [
                            "В последнее время я не замечал изменения своего интереса к сексу",
                            "Меня меньше занимает проблема секса, чем раньше",
                            "Сейчас я значительно меньше интересуюсь сексуальными проблемами, чем раньше",
                            "Я полностью утратил сексуальный интерес"
                        ]
                    }
                ],
                results: {
                    minimal: {
                        title: "Отсутствие депрессии",
                        description: "Ваш результат указывает на отсутствие депрессивных симптомов. Это нормальное состояние, которое не требует специального лечения."
                    },
                    mild: {
                        title: "Легкая депрессия",
                        description: "Ваш результат указывает на легкую депрессию. Возможно, вам стоит обратиться к психологу для консультации."
                    },
                    moderate: {
                        title: "Умеренная депрессия",
                        description: "Ваш результат указывает на умеренную депрессию. Рекомендуется обратиться к специалисту для получения помощи."
                    },
                    severe: {
                        title: "Тяжелая депрессия",
                        description: "Ваш результат указывает на тяжелую депрессию. Настоятельно рекомендуется обратиться к специалисту для получения помощи."
                    }
                },
                ranges: [
                    "0-9: Отсутствие депрессивных симптомов",
                    "10-18: Легкая депрессия",
                    "19-29: Умеренная депрессия",
                    "30-63: Тяжелая депрессия"
                ],
                disclaimer: "Внимание: Этот тест является лишь инструментом для самодиагностики и не заменяет консультацию специалиста. Если вы испытываете серьезные симптомы, обратитесь к врачу."
            },
            en: {
                title: "Beck Depression Inventory Test",
                submit: "Get Results",
                next: "Next",
                prev: "Previous",
                question: "Question",
                of: "of",
                questions: [
                    {
                        text: "Mood",
                        options: [
                            "I do not feel sad",
                            "I feel sad",
                            "I am sad all the time and I can't snap out of it",
                            "I am so sad or unhappy that I can't stand it"
                        ]
                    },
                    {
                        text: "Pessimism",
                        options: [
                            "I am not particularly discouraged about the future",
                            "I feel discouraged about the future",
                            "I feel I have nothing to look forward to",
                            "I feel the future is hopeless and that things cannot improve"
                        ]
                    },
                    {
                        text: "Sense of failure",
                        options: [
                            "I do not feel like a failure",
                            "I feel I have failed more than the average person",
                            "As I look back on my life, all I can see is a lot of failures",
                            "I feel I am a complete failure as a person"
                        ]
                    },
                    {
                        text: "Dissatisfaction",
                        options: [
                            "I get as much satisfaction out of things as I used to",
                            "I don't enjoy things the way I used to",
                            "I don't get real satisfaction out of anything anymore",
                            "I am dissatisfied or bored with everything"
                        ]
                    },
                    {
                        text: "Guilt",
                        options: [
                            "I don't feel particularly guilty",
                            "I feel guilty a good part of the time",
                            "I feel quite guilty most of the time",
                            "I feel guilty all of the time"
                        ]
                    },
                    {
                        text: "Punishment",
                        options: [
                            "I don't feel I am being punished",
                            "I feel I may be punished",
                            "I expect to be punished",
                            "I feel I am being punished"
                        ]
                    },
                    {
                        text: "Self-dislike",
                        options: [
                            "I don't feel disappointed in myself",
                            "I am disappointed in myself",
                            "I am disgusted with myself",
                            "I hate myself"
                        ]
                    },
                    {
                        text: "Self-criticalness",
                        options: [
                            "I don't feel I am any worse than anybody else",
                            "I am critical of myself for my weaknesses or mistakes",
                            "I blame myself all the time for my faults",
                            "I blame myself for everything bad that happens"
                        ]
                    },
                    {
                        text: "Suicidal thoughts",
                        options: [
                            "I don't have any thoughts of killing myself",
                            "I have thoughts of killing myself, but I would not carry them out",
                            "I would like to kill myself",
                            "I would kill myself if I had the chance"
                        ]
                    },
                    {
                        text: "Crying",
                        options: [
                            "I don't cry any more than usual",
                            "I cry more now than I used to",
                            "I cry all the time now",
                            "I used to be able to cry, but now I can't cry even though I want to"
                        ]
                    },
                    {
                        text: "Irritability",
                        options: [
                            "I am no more irritated now than I ever am",
                            "I get annoyed or irritated more easily than I used to",
                            "I feel irritated all the time now",
                            "I don't get irritated at all by the things that used to irritate me"
                        ]
                    },
                    {
                        text: "Social withdrawal",
                        options: [
                            "I have not lost interest in other people",
                            "I am less interested in other people than I used to be",
                            "I have lost most of my interest in other people",
                            "I have lost all of my interest in other people"
                        ]
                    },
                    {
                        text: "Indecisiveness",
                        options: [
                            "I make decisions about as well as ever",
                            "I find it more difficult to make decisions than usual",
                            "I have much greater difficulty in making decisions than I used to",
                            "I can't make decisions at all anymore"
                        ]
                    },
                    {
                        text: "Body image",
                        options: [
                            "I don't feel I look any worse than I used to",
                            "I am worried that I am looking old or unattractive",
                            "I feel that there are permanent changes in my appearance that make me look unattractive",
                            "I believe that I look ugly"
                        ]
                    },
                    {
                        text: "Work ability",
                        options: [
                            "I can work about as well as before",
                            "It takes an extra effort to get started at doing something",
                            "I have to push myself very hard to do anything",
                            "I can't do any work at all"
                        ]
                    },
                    {
                        text: "Sleep patterns",
                        options: [
                            "I can sleep as well as usual",
                            "I don't sleep as well as I used to",
                            "I wake up 1-2 hours earlier than usual and find it hard to get back to sleep",
                            "I wake up several hours earlier than I used to and cannot get back to sleep"
                        ]
                    },
                    {
                        text: "Fatigue",
                        options: [
                            "I don't get more tired than usual",
                            "I get tired more easily than I used to",
                            "I get tired from doing almost anything",
                            "I am too tired to do anything"
                        ]
                    },
                    {
                        text: "Appetite",
                        options: [
                            "My appetite is no worse than usual",
                            "My appetite is not as good as it used to be",
                            "My appetite is much worse now",
                            "I have no appetite at all anymore"
                        ]
                    },
                    {
                        text: "Weight loss",
                        options: [
                            "I haven't lost much weight, if any, lately",
                            "I have lost more than 5 pounds",
                            "I have lost more than 10 pounds",
                            "I have lost more than 15 pounds"
                        ]
                    },
                    {
                        text: "Health worries",
                        options: [
                            "I am no more worried about my health than usual",
                            "I am worried about physical problems like aches, pains, upset stomach, or constipation",
                            "I am very worried about physical problems and it's hard to think of much else",
                            "I am so worried about my physical problems that I cannot think about anything else"
                        ]
                    },
                    {
                        text: "Loss of interest in sex",
                        options: [
                            "I have not noticed any recent change in my interest in sex",
                            "I am less interested in sex than I used to be",
                            "I am much less interested in sex now",
                            "I have lost interest in sex completely"
                        ]
                    }
                ],
                results: {
                    minimal: {
                        title: "Minimal depression",
                        description: "Your result indicates minimal depression. This is a normal state that does not require special treatment."
                    },
                    mild: {
                        title: "Mild depression",
                        description: "Your result indicates mild depression. You may want to consult a psychologist."
                    },
                    moderate: {
                        title: "Moderate depression",
                        description: "Your result indicates moderate depression. It is recommended to seek professional help."
                    },
                    severe: {
                        title: "Severe depression",
                        description: "Your result indicates severe depression. It is strongly recommended to seek professional help."
                    }
                },
                ranges: [
                    "0-9: Minimal depression",
                    "10-18: Mild depression",
                    "19-29: Moderate depression",
                    "30-63: Severe depression"
                ],
                disclaimer: "Disclaimer: This test is a self-assessment tool only and does not replace professional consultation. If you are experiencing serious symptoms, please consult a doctor."
            },
            fr: {
                title: "Test de dépression de l'échelle de Beck",
                submit: "Obtenir les résultats",
                next: "Suivant",
                prev: "Précédent",
                question: "Question",
                of: "de",
                questions: [
                    {
                        text: "Humeur",
                        options: [
                            "Je ne me sens pas triste",
                            "Je me sens triste",
                            "Je me sens triste tout le temps et je n'arrive pas à m'en sortir",
                            "Je me sens si triste ou malheureux que je ne peux pas le supporter"
                        ]
                    },
                    {
                        text: "Pessimisme",
                        options: [
                            "Je ne suis pas particulièrement découragé par l'avenir",
                            "Je me sens découragé par l'avenir",
                            "Je sens que je n'ai rien à attendre de l'avenir",
                            "Je sens que l'avenir est sans espoir et que les choses ne peuvent pas s'améliorer"
                        ]
                    },
                    {
                        text: "Sentiment d'échec",
                        options: [
                            "Je ne me sens pas comme un échec",
                            "Je sens que j'ai échoué plus que la personne moyenne",
                            "Quand je regarde en arrière sur ma vie, tout ce que je vois, c'est beaucoup d'échecs",
                            "Je me sens comme un échec complet en tant que personne"
                        ]
                    },
                    {
                        text: "Insatisfaction",
                        options: [
                            "Je tire autant de satisfaction des choses qu'avant",
                            "Je ne profite pas des choses comme avant",
                            "Je ne tire plus de véritable satisfaction de quoi que ce soit",
                            "Je suis insatisfait ou ennuyé par tout"
                        ]
                    },
                    {
                        text: "Culpabilité",
                        options: [
                            "Je ne me sens pas particulièrement coupable",
                            "Je me sens coupable une bonne partie du temps",
                            "Je me sens assez coupable la plupart du temps",
                            "Je me sens coupable tout le temps"
                        ]
                    },
                    {
                        text: "Sentiment de punition",
                        options: [
                            "Je ne sens pas que je peux être puni pour quoi que ce soit",
                            "Je sens que je peux être puni",
                            "Je m'attends à être puni",
                            "Je sens que je suis déjà puni"
                        ]
                    },
                    {
                        text: "Estime de soi",
                        options: [
                            "Je ne suis pas déçu de moi-même",
                            "Je suis déçu de moi-même",
                            "Je me dégoûte",
                            "Je me déteste"
                        ]
                    },
                    {
                        text: "Autocritique",
                        options: [
                            "Je sais que je ne suis pas pire que les autres",
                            "Je me critique pour mes erreurs et mes faiblesses",
                            "Je me blâme tout le temps pour mes actions",
                            "Je me blâme pour tout ce qui va mal"
                        ]
                    },
                    {
                        text: "Pensées suicidaires",
                        options: [
                            "Je n'ai jamais eu de pensées suicidaires",
                            "J'ai des pensées suicidaires, mais je ne les mettrais pas en œuvre",
                            "Je voudrais me tuer",
                            "Je me tuerais si j'en avais l'occasion"
                        ]
                    },
                    {
                        text: "Pleurs",
                        options: [
                            "Je ne pleure pas plus que d'habitude",
                            "Je pleure plus maintenant qu'avant",
                            "Je pleure tout le temps maintenant",
                            "Avant je pouvais pleurer, mais maintenant je ne peux pas, même quand je veux"
                        ]
                    },
                    {
                        text: "Irritabilité",
                        options: [
                            "Je ne suis pas plus irritable que d'habitude",
                            "Je m'irrite plus facilement qu'avant",
                            "Je me sens constamment irrité maintenant",
                            "Je suis devenu indifférent aux choses qui m'irritaient auparavant"
                        ]
                    },
                    {
                        text: "Intérêt social",
                        options: [
                            "Je n'ai pas perdu tout intérêt pour les autres",
                            "Je m'intéresse moins aux autres qu'avant",
                            "J'ai presque perdu tout intérêt pour les autres",
                            "J'ai complètement perdu tout intérêt pour les autres"
                        ]
                    },
                    {
                        text: "Prise de décision",
                        options: [
                            "Je reporte la prise de décision parfois, comme avant",
                            "Je reporte plus souvent la prise de décision qu'avant",
                            "J'ai plus de difficulté à prendre des décisions qu'avant",
                            "Je ne peux plus prendre de décisions"
                        ]
                    },
                    {
                        text: "Apparence",
                        options: [
                            "Je n'ai pas l'air pire qu'avant",
                            "Je crains de paraître vieux et peu attrayant",
                            "Je pense que mon apparence a subi des changements permanents qui me rendent peu attrayant",
                            "Je sens que j'ai l'air laid"
                        ]
                    },
                    {
                        text: "Capacité de travail",
                        options: [
                            "Je peux travailler aussi bien qu'avant",
                            "J'ai besoin d'un effort supplémentaire pour commencer à faire quelque chose",
                            "Je dois me pousser très fort pour faire quoi que ce soit",
                            "Je ne peux faire aucun travail du tout"
                        ]
                    },
                    {
                        text: "Sommeil",
                        options: [
                            "Je dors aussi bien que d'habitude",
                            "Je dors moins bien qu'avant",
                            "Je me réveille 1 à 2 heures plus tôt et j'ai du mal à me rendormir",
                            "Je me réveille plusieurs heures plus tôt que d'habitude et je ne peux pas me rendormir"
                        ]
                    },
                    {
                        text: "Fatigue",
                        options: [
                            "Je ne suis pas plus fatigué que d'habitude",
                            "Je me fatigue plus vite qu'avant",
                            "Je me fatigue de presque tout ce que je fais",
                            "Je suis trop fatigué pour faire quoi que ce soit"
                        ]
                    },
                    {
                        text: "Appétit",
                        options: [
                            "Mon appétit n'est pas pire que d'habitude",
                            "Mon appétit n'est pas aussi bon qu'avant",
                            "Mon appétit est bien pire maintenant",
                            "Je n'ai plus d'appétit du tout"
                        ]
                    },
                    {
                        text: "Perte de poids",
                        options: [
                            "Récemment, je n'ai pas perdu de poids ou la perte est insignifiante",
                            "J'ai perdu plus de 2 kg",
                            "J'ai perdu plus de 5 kg",
                            "J'ai perdu plus de 7 kg"
                        ]
                    },
                    {
                        text: "Préoccupation de santé",
                        options: [
                            "Je ne m'inquiète pas pour ma santé plus que d'habitude",
                            "Je m'inquiète pour mes problèmes de santé physique, comme les douleurs, les maux d'estomac, la constipation, etc.",
                            "Je suis très préoccupé par mon état physique et j'ai du mal à penser à autre chose",
                            "Je suis tellement préoccupé par mon état physique que je ne peux penser à rien d'autre"
                        ]
                    },
                    {
                        text: "Libido",
                        options: [
                            "Je n'ai pas remarqué de changement récent dans mon intérêt pour le sexe",
                            "Je suis moins intéressé par le sexe qu'avant",
                            "Je suis beaucoup moins intéressé par le sexe maintenant",
                            "J'ai complètement perdu tout intérêt sexuel"
                        ]
                    }
                ],
                results: {
                    minimal: {
                        title: "Dépression minimale",
                        description: "Votre résultat indique une dépression minimale. C'est un état normal qui ne nécessite pas de traitement spécial."
                    },
                    mild: {
                        title: "Dépression légère",
                        description: "Votre résultat indique une dépression légère. Vous voudrez peut-être consulter un psychologue."
                    },
                    moderate: {
                        title: "Dépression modérée",
                        description: "Votre résultat indique une dépression modérée. Il est recommandé de demander de l'aide professionnelle."
                    },
                    severe: {
                        title: "Dépression sévère",
                        description: "Votre résultat indique une dépression sévère. Il est fortement recommandé de demander de l'aide professionnelle."
                    }
                },
                ranges: [
                    "0-9: Dépression minimale",
                    "10-18: Dépression légère",
                    "19-29: Dépression modérée",
                    "30-63: Dépression sévère"
                ],
                disclaimer: "Attention: Ce test est un outil d'auto-évaluation seulement et ne remplace pas une consultation professionnelle. Si vous éprouvez des symptômes graves, consultez un médecin."
            }
        };

        let currentLanguage = 'ru';
        let currentQuestion = 0;
        let userAnswers = Array(testData.ru.questions.length).fill(null);

        // Инициализация при загрузке страницы
        document.addEventListener('DOMContentLoaded', function() {
            renderQuestion();
            setupEventListeners();
            updateProgress();
        });

        // Функция для отрисовки текущего вопроса
        function renderQuestion() {
            const questionsContainer = document.getElementById('questions-container');
            questionsContainer.innerHTML = '';
            
            const question = testData[currentLanguage].questions[currentQuestion];
            
            const questionElement = document.createElement('div');
            questionElement.className = 'question';
            
            const questionText = document.createElement('div');
            questionText.className = 'question-text';
            questionText.textContent = `${currentQuestion + 1}. ${question.text}`;
            questionElement.appendChild(questionText);
            
            const optionsContainer = document.createElement('div');
            optionsContainer.className = 'options';
            
            question.options.forEach((option, optionIndex) => {
                const optionElement = document.createElement('div');
                optionElement.className = 'option';
                optionElement.dataset.value = optionIndex;
                optionElement.textContent = option;
                
                // Проверяем, был ли уже выбран этот ответ
                if (userAnswers[currentQuestion] === optionIndex) {
                    optionElement.classList.add('selected');
                }
                
                optionElement.addEventListener('click', function() {
                    // Убираем выделение с других вариантов в этом вопросе
                    const options = this.parentElement.querySelectorAll('.option');
                    options.forEach(opt => opt.classList.remove('selected'));
                    
                    // Выделяем выбранный вариант
                    this.classList.add('selected');
                    
                    // Сохраняем ответ
                    userAnswers[currentQuestion] = optionIndex;
                    
                    // Включаем кнопку "Далее", если она была отключена
                    document.getElementById('next-btn').disabled = false;
                });
                
                optionsContainer.appendChild(optionElement);
            });
            
            questionElement.appendChild(optionsContainer);
            questionsContainer.appendChild(questionElement);
            
            // Обновляем состояние кнопок навигации
            updateNavigationButtons();
        }

        // Обновление кнопок навигации
        function updateNavigationButtons() {
            document.getElementById('prev-btn').disabled = currentQuestion === 0;
            
            if (currentQuestion === testData[currentLanguage].questions.length - 1) {
                document.getElementById('next-btn').style.display = 'none';
                document.getElementById('submit-btn').style.display = 'block';
            } else {
                document.getElementById('next-btn').style.display = 'block';
                document.getElementById('submit-btn').style.display = 'none';
            }
            
            // Обновляем текст кнопок
            document.getElementById('prev-btn').textContent = testData[currentLanguage].prev;
            document.getElementById('next-btn').textContent = testData[currentLanguage].next;
        }

        // Обновление прогресс-бара
        function updateProgress() {
            const progress = ((currentQuestion + 1) / testData[currentLanguage].questions.length) * 100;
            document.getElementById('progress-bar').style.width = `${progress}%`;
            document.getElementById('progress-text').textContent = 
                `${testData[currentLanguage].question} ${currentQuestion + 1} ${testData[currentLanguage].of} ${testData[currentLanguage].questions.length}`;
        }

        // Настройка обработчиков событий
        function setupEventListeners() {
            // Обработчики для кнопок выбора языка
            document.querySelectorAll('.language-btn').forEach(button => {
                button.addEventListener('click', function() {
                    // Убираем активный класс со всех кнопок
                    document.querySelectorAll('.language-btn').forEach(btn => {
                        btn.classList.remove('active');
                    });
                    
                    // Добавляем активный класс к текущей кнопке
                    this.classList.add('active');
                    
                    // Меняем язык
                    currentLanguage = this.dataset.lang;
                    
                    // Обновляем интерфейс
                    document.getElementById('title').textContent = testData[currentLanguage].title;
                    document.getElementById('submit-btn').textContent = testData[currentLanguage].submit;
                    document.getElementById('disclaimer').textContent = testData[currentLanguage].disclaimer;
                    
                    // Перерисовываем текущий вопрос
                    renderQuestion();
                    
                    // Обновляем прогресс
                    updateProgress();
                    
                    // Скрываем предыдущий результат
                    document.getElementById('result').style.display = 'none';
                });
            });
            
            // Обработчик для кнопки "Назад"
            document.getElementById('prev-btn').addEventListener('click', function() {
                if (currentQuestion > 0) {
                    currentQuestion--;
                    renderQuestion();
                    updateProgress();
                }
            });
            
            // Обработчик для кнопки "Далее"
            document.getElementById('next-btn').addEventListener('click', function() {
                if (userAnswers[currentQuestion] === null) {
                    alert(currentLanguage === 'ru' ? 'Пожалуйста, выберите ответ' : 
                          currentLanguage === 'en' ? 'Please select an answer' : 
                          'Veuillez sélectionner une réponse');
                    return;
                }
                
                if (currentQuestion < testData[currentLanguage].questions.length - 1) {
                    currentQuestion++;
                    renderQuestion();
                    updateProgress();
                }
            });
            
            // Обработчик для кнопки отправки
            document.getElementById('submit-btn').addEventListener('click', function() {
                if (userAnswers[currentQuestion] === null) {
                    alert(currentLanguage === 'ru' ? 'Пожалуйста, выберите ответ' : 
                          currentLanguage === 'en' ? 'Please select an answer' : 
                          'Veuillez sélectionner une réponse');
                    return;
                }
                
                calculateResults();
            });
        }

        // Функция для расчета результатов
        function calculateResults() {
            // Проверяем, что на все вопросы даны ответы
            if (userAnswers.includes(null)) {
                alert(currentLanguage === 'ru' ? 'Пожалуйста, ответьте на все вопросы' : 
                      currentLanguage === 'en' ? 'Please answer all questions' : 
                      'Veuillez répondre à toutes les questions');
                return;
            }
            
            // Считаем сумму баллов
            const totalScore = userAnswers.reduce((sum, answer) => sum + parseInt(answer), 0);
            
            // Определяем уровень депрессии
            let level, resultClass;
            if (totalScore <= 9) {
                level = 'minimal';
                resultClass = 'minimal';
            } else if (totalScore <= 18) {
                level = 'mild';
                resultClass = 'mild';
            } else if (totalScore <= 29) {
                level = 'moderate';
                resultClass = 'moderate';
            } else {
                level = 'severe';
                resultClass = 'severe';
            }
            
            // Отображаем результат
            const resultElement = document.getElementById('result');
            resultElement.className = `result ${resultClass}`;
            
            resultElement.innerHTML = `
                <div class="result-title">${testData[currentLanguage].results[level].title}</div>
                <div class="result-score">${currentLanguage === 'ru' ? 'Сумма баллов' : currentLanguage === 'en' ? 'Total score' : 'Score total'}: ${totalScore}</div>
                <div class="result-description">${testData[currentLanguage].results[level].description}</div>
                
                <div class="result-range">
                    <div class="range-title" style="font-weight: bold; margin-bottom: 10px;">${currentLanguage === 'ru' ? 'Интерпретация результатов:' : currentLanguage === 'en' ? 'Result interpretation:' : 'Interprétation des résultats:'}</div>
                    ${testData[currentLanguage].ranges.map((range, index) => {
                        const isActive = 
                            (level === 'minimal' && index === 0) ||
                            (level === 'mild' && index === 1) ||
                            (level === 'moderate' && index === 2) ||
                            (level === 'severe' && index === 3);
                        return `<div class="range-item ${isActive ? 'active' : ''}">${range}</div>`;
                    }).join('')}
                </div>
                
                <button class="restart-btn" id="restart-btn">${currentLanguage === 'ru' ? 'Пройти тест заново' : currentLanguage === 'en' ? 'Take the test again' : 'Repasser le test'}</button>
            `;
            
            resultElement.style.display = 'block';
            
            // Обработчик для кнопки перезапуска
            document.getElementById('restart-btn').addEventListener('click', function() {
                currentQuestion = 0;
                userAnswers = Array(testData[currentLanguage].questions.length).fill(null);
                renderQuestion();
                updateProgress();
                resultElement.style.display = 'none';
            });
            
            // Прокручиваем к результату
            resultElement.scrollIntoView({ behavior: 'smooth' });
        }
