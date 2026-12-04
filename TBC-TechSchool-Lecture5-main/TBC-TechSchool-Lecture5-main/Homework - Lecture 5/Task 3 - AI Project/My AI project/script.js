// HTML ელემენტების წამოღება ID-ის მიხედვით
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("new-quote-btn");
const saveQuoteBtn = document.getElementById("save-quote-btn");
const favoritesList = document.getElementById("favorites-list");

// მზა ქართული ციტატების მასივი (გამოიყენება თუ API-სთან კავშირი ვერ მოხერხდა)
const fallbackQuotes = [
    {
        quote: "წარმატება არის პატარა ძალისხმევების ჯამი, რომელსაც ყოველდღე იმეორებ.",
        author: "რობერტ კოლიერი"
    },
    {
        quote: "დაიწყე იქიდან, სადაც ხარ. გამოიყენე ის, რაც გაქვს. გააკეთე ის, რაც შეგიძლია.",
        author: "არტურ ეში"
    },
    {
        quote: "ყველაზე დიდი სირთულე საქმის დაწყებაა, დანარჩენი მხოლოდ მოთმინებაა.",
        author: "ილია ჭავჭავაძე"
    },
    {
        quote: "სწავლა სინათლეა, ხოლო შრომა — წარმატების მთავარი გასაღები.",
        author: "ხალხური სიბრძნე"
    },
    {
        quote: "არასოდეს დანებდე იმიტომ, რომ სწავლას დრო სჭირდება.",
        author: "ჯეკ კენფილდი"
    }
];

// ასინქრონული ფუნქცია API-დან ახალი ციტატის წამოსაღებად
async function getQuote() {
    quoteText.textContent = "ციტატა იტვირთება...";
    quoteAuthor.textContent = "";

    try {
        // მოთხოვნის გაგზავნა საჯარო API-ზე
        const response = await fetch("https://dummyjson.com/quotes/random");

        // ვამოწმებთ, წარმატებით მოვიდა თუ არა პასუხი
        if (!response.ok) {
            throw new Error("API-სთან კავშირი ვერ მოხერხდა");
        }

        // JSON მონაცემების გარდაქმნა JavaScript ობიექტად
        const data = await response.json();

        // ეკრანზე ციტატისა და ავტორის გამოტანა
        quoteText.textContent = `"${data.quote}"`;
        quoteAuthor.textContent = `— ${data.author}`;
    } catch (error) {
        // თუ ინტერნეტი გათიშულია ან API არ მუშაობს, ვიღებთ შემთხვევით ქართულ ციტატას
        console.error("შეცდომა:", error);

        const randomIndex = Math.floor(Math.random() * fallbackQuotes.length);
        const randomQuote = fallbackQuotes[randomIndex];

        quoteText.textContent = `"${randomQuote.quote}"`;
        quoteAuthor.textContent = `— ${randomQuote.author}`;
    }
}

// ფუნქცია მიმდინარე ციტატის ფავორიტების სიაში დასამატებლად
function saveFavorite() {
    // თუ ციტატა ჯერ იტვირთება, შენახვას არ ვაკეთებთ
    if (quoteAuthor.textContent === "") {
        return;
    }

    // ახალი სიის ელემენტის (li) შექმნა
    const listItem = document.createElement("li");
    listItem.className = "bg-slate-900 p-4 rounded-lg border border-slate-700 flex justify-between items-center gap-4";

    // ციტატის ტექსტის შექმნა
    const textSpan = document.createElement("span");
    textSpan.className = "text-slate-200 text-sm";
    textSpan.textContent = `${quoteText.textContent} ${quoteAuthor.textContent}`;

    // წაშლის ღილაკის შექმნა
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1 rounded-lg";
    deleteBtn.textContent = "წაშლა";

    // წაშლის ღილაკზე დაჭერისას წაიშალოს კონკრეტული ელემენტი სიიდან
    deleteBtn.addEventListener("click", function () {
        listItem.remove();
    });

    // ტექსტისა და ღილაკის ჩამატება li ელემენტში
    listItem.appendChild(textSpan);
    listItem.appendChild(deleteBtn);

    // li ელემენტის ჩამატება ul სიაში
    favoritesList.appendChild(listItem);
}

// ღილაკებზე დაჭერის მოვლენების (Event Listeners) მიბმა
newQuoteBtn.addEventListener("click", getQuote);
saveQuoteBtn.addEventListener("click", saveFavorite);

// გვერდის ჩატვირთვისას პირველი ციტატის ავტომატური გამოტანა
getQuote();