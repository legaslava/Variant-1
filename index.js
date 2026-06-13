// 1. Дані та Валідація
const students = [
  { name: "Олександр", age: 20, gpa: 85, faculty: "CS" },
  { name: "Марія", age: 22, gpa: 92, faculty: "Math" },
  { name: "Іван", age: 21, gpa: 78, faculty: "CS" }
];

const validateStudent = (s) => s.name && s.age > 0 && s.gpa >= 0 && s.faculty;

// 2. Функції обробки
const getStats = (data) => {
  if (!data.length) return "Порожній масив";
  const avgGpa = data.reduce((sum, s) => sum + s.gpa, 0) / data.length;
  const top3 = [...data].sort((a, b) => b.gpa - a.gpa).slice(0, 3);
  return { avgGpa, top3 };
};

// 3. Алгоритми сортування (Bubble & Quick)
const bubbleSort = (arr, key) => {
  let list = [...arr];
  let comparisons = 0;
  for (let i = 0; i < list.length; i++) {
    for (let j = 0; j < list.length - i - 1; j++) {
      comparisons++;
      if (list[j][key] > list[j + 1][key]) {
        [list[j], list[j + 1]] = [list[j + 1], list[j]];
      }
    }
  }
  return { sorted: list, comparisons };
};

const quickSort = (arr, key) => {
  let comparisons = 0;
  const sort = (a) => {
    if (a.length <= 1) return a;
    let pivot = a[0];
    let left = [], right = [];
    for (let i = 1; i < a.length; i++) {
      comparisons++;
      a[i][key] < pivot[key] ? left.push(a[i]) : right.push(a[i]);
    }
    return [...sort(left), pivot, ...sort(right)];
  };
  return { sorted: sort(arr), comparisons };
};

const runSystem = () => {
  console.log("--- СИСТЕМА УПРАВЛІННЯ СТУДЕНТАМИ ---");
  console.log("1. Показати статистику");
  console.log("2. Сортування (Bubble)");
  console.log("3. Сортування (Quick)");
  
  // Тут ви можете викликати конкретні функції залежно від того, що хочете перевірити
  const stats = getStats(students);
  console.log("Результат статистики:", stats);
};

runSystem();