PRODUCT_INFO_SCHEMA = {
    "type": "object",
    "strict": True,
    "properties": {
        "name": {
            "type": "string",
            "description": "Полное название пищевого продукта."
        },
        "composition": {
            "type": "string",
            "description": "Список ингредиентов продукта, перечисленных через запятую.",
            "example": "мука пшеничная, сахар, вода питьевая, масло подсолнечное, соль"
        },
        "energyValue": {
            "type": "object",
            "description": "Объект, содержащий данные об энергетической ценности продукта (КБЖУ).",
            "properties": {
                "weight": {
                    "type": "string",
                    "description": "Вес продукта, на который приводятся данные КБЖУ (например, '100г').",
                    "example": "100г"
                },
                "kcal": {
                    "type": "number",
                    "description": "Энергетическая ценность в килокалориях (ккал).",
                    "minimum": 0
                },
                "protein": {
                    "type": "number",
                    "description": "Количество белков в граммах (г).",
                    "minimum": 0
                },
                "fat": {
                    "type": "number",
                    "description": "Количество жиров в граммах (г).",
                    "minimum": 0
                },
                "carbohydrates": {
                    "type": "number",
                    "description": "Количество углеводов в граммах (г).",
                    "minimum": 0
                }
            },
            "required": ["weight", "kcal", "protein", "fat", "carbohydrates"]
        },
        "aiAnalysis": {
            "type": "string",
            "description": "ИИ-анализ продукта от диетолога-нутрициолога с оценкой вреда/пользы."
        }
    },
    "required": ["name", "composition", "energyValue", "aiAnalysis"]
}

AI_ANALYSIS_SCHEMA = {
    "type": "object",
    "strict": True,
    "properties": {
        "aiAnalysis": {
            "type": "string",
            "description": "ИИ-анализ состава продукта от диетолога-нутрициолога с оценкой вреда/пользы. Начинается с вердикта (вредно/скорее вредно/нейтрально/скорее полезно/полезно), затем развернутое объяснение на 70-120 слов."
        }
    },
    "required": ["aiAnalysis"]
}
