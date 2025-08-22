//1
setTimeout(() => {
    console.log("Привет, мир!");
}, 2000);

//2
function showTime() {
    const now = new Date();

    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');

    console.log(`${hours}:${minutes}:${seconds}`);

}
setInterval(showTime, 1000)


//3
let count = 0

const timerId = setInterval(() => {
  const now = new Date();

  let hours = String(now.getHours()).padStart(2, '0');
  let minutes = String(now.getMinutes()).padStart(2, '0');
  let seconds = String(now.getSeconds()).padStart(2, '0');

  console.log(`${hours}:${minutes}:${seconds}`);

  count++;

  if (count >= 5) {
    clearInterval(timerId);
    console.log("Интервал остановлен");
  }
}, 1000);

//4

function fetchData() {
    const myPromise = new Promise((resolve, reject) => {
        const success = true; 
        if (success) {
          resolve("Данные получены!");
        } else {
          reject("Данные не получены!");
        }
      });
       myPromise
        .then(result => console.log(result))  
        
}

setInterval(fetchData,3000)

//5
function fetchDataWithError() {
    const myPromise = new Promise((resolve, reject) => {
        const success = false
        if (success) {
            resolve("Данные получены!");
        } else {
            reject("Данные не получены!");
        }
    });
    myPromise
        .then(result => console.log(result))
        .catch(error => console.log(error));
}

setInterval(fetchDataWithError, 2000)

//6
async function fetchDataAsync() {
    try {
      const result = await fetchData(); 
      return result; 
    } catch (error) {
      console.error("Ошибка при получении данных:", error);
    }
  }

  fetchDataAsync().then(data => {
    console.log("Результат:", data);
  });

//7
async function fetchDataWithErrorAsync() {
    try {
        const result = await fetchDataWithError();
        console.log("Результат:", result);
    } catch (error) {
        console.error("Обработанная ошибка:", error.message);
    }
}

fetchDataWithErrorAsync();


//8
async function task1() {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve("task1 ");
      }, 1000);
    });
  }
  async function task2() {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve("task2");
      }, 2000);
    });
  }

  task1().then(result => console.log(result));
  task2().then(result => console.log(result));

      async function runTasks() {
        const result1 = await task1();
        console.log(result1);
  
        const result2 = await task2();
        console.log(result2);
      }
  
      runTasks();

//9

async function taskA() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("taskA выполнена через 2 секунды");
    }, 2000);
  });
}

async function taskB() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("taskB выполнена через 3 секунды");
    }, 3000);
  });
}

async function runTasks() {
  const results = await Promise.all([taskA(), taskB()]);
  console.log("Результаты:", results);
}

runTasks();

//10
async function delayedMessage(message,delay) {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log(message)
      resolve()
    },delay
  )
  })
  
}
delayedMessage('hello world',1000)