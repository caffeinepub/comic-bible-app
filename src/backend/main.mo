import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";

actor {
  type Testament = {
    #oldTestament;
    #newTestament;
  };

  type Book = {
    name : Text;
    abbreviation : Text;
    testament : Testament;
    chapters : Nat;
  };

  type Verse = {
    book : Text;
    chapter : Nat;
    verse : Nat;
    text : Text;
  };

  // Retained for upgrade compatibility with previous version.
  // The old canister stored verses in this map; verse data now lives in the frontend JSON asset.
  let verses = Map.empty<Text, Verse>();

  // All 66 canonical books — verse data is served from the frontend JSON asset
  let books = Map.fromIter<Text, Book>(
    [
      ("Genesis", { name = "Genesis"; abbreviation = "Gen"; testament = #oldTestament; chapters = 50 }),
      ("Exodus", { name = "Exodus"; abbreviation = "Exo"; testament = #oldTestament; chapters = 40 }),
      ("Leviticus", { name = "Leviticus"; abbreviation = "Lev"; testament = #oldTestament; chapters = 27 }),
      ("Numbers", { name = "Numbers"; abbreviation = "Num"; testament = #oldTestament; chapters = 36 }),
      ("Deuteronomy", { name = "Deuteronomy"; abbreviation = "Deu"; testament = #oldTestament; chapters = 34 }),
      ("Joshua", { name = "Joshua"; abbreviation = "Jos"; testament = #oldTestament; chapters = 24 }),
      ("Judges", { name = "Judges"; abbreviation = "Jdg"; testament = #oldTestament; chapters = 21 }),
      ("Ruth", { name = "Ruth"; abbreviation = "Rut"; testament = #oldTestament; chapters = 4 }),
      ("1 Samuel", { name = "1 Samuel"; abbreviation = "1Sa"; testament = #oldTestament; chapters = 31 }),
      ("2 Samuel", { name = "2 Samuel"; abbreviation = "2Sa"; testament = #oldTestament; chapters = 24 }),
      ("1 Kings", { name = "1 Kings"; abbreviation = "1Ki"; testament = #oldTestament; chapters = 22 }),
      ("2 Kings", { name = "2 Kings"; abbreviation = "2Ki"; testament = #oldTestament; chapters = 25 }),
      ("1 Chronicles", { name = "1 Chronicles"; abbreviation = "1Ch"; testament = #oldTestament; chapters = 29 }),
      ("2 Chronicles", { name = "2 Chronicles"; abbreviation = "2Ch"; testament = #oldTestament; chapters = 36 }),
      ("Ezra", { name = "Ezra"; abbreviation = "Ezr"; testament = #oldTestament; chapters = 10 }),
      ("Nehemiah", { name = "Nehemiah"; abbreviation = "Neh"; testament = #oldTestament; chapters = 13 }),
      ("Esther", { name = "Esther"; abbreviation = "Est"; testament = #oldTestament; chapters = 10 }),
      ("Job", { name = "Job"; abbreviation = "Job"; testament = #oldTestament; chapters = 42 }),
      ("Psalms", { name = "Psalms"; abbreviation = "Psa"; testament = #oldTestament; chapters = 150 }),
      ("Proverbs", { name = "Proverbs"; abbreviation = "Pro"; testament = #oldTestament; chapters = 31 }),
      ("Ecclesiastes", { name = "Ecclesiastes"; abbreviation = "Ecc"; testament = #oldTestament; chapters = 12 }),
      ("Song of Solomon", { name = "Song of Solomon"; abbreviation = "Son"; testament = #oldTestament; chapters = 8 }),
      ("Isaiah", { name = "Isaiah"; abbreviation = "Isa"; testament = #oldTestament; chapters = 66 }),
      ("Jeremiah", { name = "Jeremiah"; abbreviation = "Jer"; testament = #oldTestament; chapters = 52 }),
      ("Lamentations", { name = "Lamentations"; abbreviation = "Lam"; testament = #oldTestament; chapters = 5 }),
      ("Ezekiel", { name = "Ezekiel"; abbreviation = "Eze"; testament = #oldTestament; chapters = 48 }),
      ("Daniel", { name = "Daniel"; abbreviation = "Dan"; testament = #oldTestament; chapters = 12 }),
      ("Hosea", { name = "Hosea"; abbreviation = "Hos"; testament = #oldTestament; chapters = 14 }),
      ("Joel", { name = "Joel"; abbreviation = "Joe"; testament = #oldTestament; chapters = 3 }),
      ("Amos", { name = "Amos"; abbreviation = "Amo"; testament = #oldTestament; chapters = 9 }),
      ("Obadiah", { name = "Obadiah"; abbreviation = "Oba"; testament = #oldTestament; chapters = 1 }),
      ("Jonah", { name = "Jonah"; abbreviation = "Jon"; testament = #oldTestament; chapters = 4 }),
      ("Micah", { name = "Micah"; abbreviation = "Mic"; testament = #oldTestament; chapters = 7 }),
      ("Nahum", { name = "Nahum"; abbreviation = "Nah"; testament = #oldTestament; chapters = 3 }),
      ("Habakkuk", { name = "Habakkuk"; abbreviation = "Hab"; testament = #oldTestament; chapters = 3 }),
      ("Zephaniah", { name = "Zephaniah"; abbreviation = "Zep"; testament = #oldTestament; chapters = 3 }),
      ("Haggai", { name = "Haggai"; abbreviation = "Hag"; testament = #oldTestament; chapters = 2 }),
      ("Zechariah", { name = "Zechariah"; abbreviation = "Zec"; testament = #oldTestament; chapters = 14 }),
      ("Malachi", { name = "Malachi"; abbreviation = "Mal"; testament = #oldTestament; chapters = 4 }),
      ("Matthew", { name = "Matthew"; abbreviation = "Mat"; testament = #newTestament; chapters = 28 }),
      ("Mark", { name = "Mark"; abbreviation = "Mar"; testament = #newTestament; chapters = 16 }),
      ("Luke", { name = "Luke"; abbreviation = "Luk"; testament = #newTestament; chapters = 24 }),
      ("John", { name = "John"; abbreviation = "Joh"; testament = #newTestament; chapters = 21 }),
      ("Acts", { name = "Acts"; abbreviation = "Act"; testament = #newTestament; chapters = 28 }),
      ("Romans", { name = "Romans"; abbreviation = "Rom"; testament = #newTestament; chapters = 16 }),
      ("1 Corinthians", { name = "1 Corinthians"; abbreviation = "1Co"; testament = #newTestament; chapters = 16 }),
      ("2 Corinthians", { name = "2 Corinthians"; abbreviation = "2Co"; testament = #newTestament; chapters = 13 }),
      ("Galatians", { name = "Galatians"; abbreviation = "Gal"; testament = #newTestament; chapters = 6 }),
      ("Ephesians", { name = "Ephesians"; abbreviation = "Eph"; testament = #newTestament; chapters = 6 }),
      ("Philippians", { name = "Philippians"; abbreviation = "Php"; testament = #newTestament; chapters = 4 }),
      ("Colossians", { name = "Colossians"; abbreviation = "Col"; testament = #newTestament; chapters = 4 }),
      ("1 Thessalonians", { name = "1 Thessalonians"; abbreviation = "1Th"; testament = #newTestament; chapters = 5 }),
      ("2 Thessalonians", { name = "2 Thessalonians"; abbreviation = "2Th"; testament = #newTestament; chapters = 3 }),
      ("1 Timothy", { name = "1 Timothy"; abbreviation = "1Ti"; testament = #newTestament; chapters = 6 }),
      ("2 Timothy", { name = "2 Timothy"; abbreviation = "2Ti"; testament = #newTestament; chapters = 4 }),
      ("Titus", { name = "Titus"; abbreviation = "Tit"; testament = #newTestament; chapters = 3 }),
      ("Philemon", { name = "Philemon"; abbreviation = "Phm"; testament = #newTestament; chapters = 1 }),
      ("Hebrews", { name = "Hebrews"; abbreviation = "Heb"; testament = #newTestament; chapters = 13 }),
      ("James", { name = "James"; abbreviation = "Jas"; testament = #newTestament; chapters = 5 }),
      ("1 Peter", { name = "1 Peter"; abbreviation = "1Pe"; testament = #newTestament; chapters = 5 }),
      ("2 Peter", { name = "2 Peter"; abbreviation = "2Pe"; testament = #newTestament; chapters = 3 }),
      ("1 John", { name = "1 John"; abbreviation = "1Jo"; testament = #newTestament; chapters = 5 }),
      ("2 John", { name = "2 John"; abbreviation = "2Jo"; testament = #newTestament; chapters = 1 }),
      ("3 John", { name = "3 John"; abbreviation = "3Jo"; testament = #newTestament; chapters = 1 }),
      ("Jude", { name = "Jude"; abbreviation = "Jud"; testament = #newTestament; chapters = 1 }),
      ("Revelation", { name = "Revelation"; abbreviation = "Rev"; testament = #newTestament; chapters = 22 }),
    ].values(),
  );

  public query ({ caller }) func getAllBooks() : async [Book] {
    books.values().toArray();
  };

  public query ({ caller }) func getBookByName(name : Text) : async Book {
    switch (books.get(name)) {
      case (null) { Runtime.trap("Book not found") };
      case (?book) { book };
    };
  };

  // Verse queries are handled in the frontend via the bundled JSON asset
  public query ({ caller }) func getVersesByBookAndChapter(book : Text, chapter : Nat) : async [Verse] {
    [];
  };

  public query ({ caller }) func searchVersesByKeyword(keyword : Text) : async [Verse] {
    [];
  };

  public query ({ caller }) func getVerse(book : Text, chapter : Nat, verseNumber : Nat) : async Verse {
    Runtime.trap("Use the frontend Bible data for verse lookup");
  };
};
