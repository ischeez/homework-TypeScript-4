// let bossHeatlh = 150;

// class Employee {
//     constructor (
//         public name: string,
//         protected salary: number,
//     ){}

//     work (){
//         console.log(`${this.name} выполняет обычную работу.`);
//     }
//     attack(){
//         bossHeatlh -= 10;
//         return bossHeatlh;
//     }
//     getSalary(){
//         return this.salary;

//     }
// }


// class Manager extends Employee {
//     public teamSize: number;

//     constructor (name : string , salary: number, teamSize: number){
//         super(name, salary);
//         this.teamSize = teamSize; 
//     }
//     work(){
//         console.log(`${this.name} пьет кофе и раздает задачи.`);
//     }

//     holdMeeting() {
//         console.log(`${this.name}  проводит совещание для ${this.teamSize} пиполс.`);

//     }
//     attack(){
//         bossHeatlh -= 15;
//         return bossHeatlh
//     }
// }

// const arr: Employee [] = [ new Employee('Alex', 500), new Manager ('Donald', 1000,9)];

// for(const hero of arr){
//     hero.attack();
//     console.log(bossHeatlh) ;
// }

//// const empl = new Employee ('Alex', 500);

/// const manager = new Manager ('Alex', 500, 9);

/// manager.holdMeeting();
/// console.log(manager.getSalary());
// manager.work();

/// console.log(empl.attack());
//// console.log(manager.attack());


// abstract class Transport {
//     constructor( public speed: number) {}
    
//     abstract move(): void;


//     stop(){
//         console.log('Траноспорт остановился');
//     }
// }


// class Car extends Transport {
//     move(): void {
//         console.log(`Машина едет по дорогое со скоростью ${this.speed} км/ч.`);

//     }
// }

// class Ship extends Transport {
//     move () {
//         console.log(`Корабль плывет по воде со скоростью ${this.speed} узлов.`)
//     }
// }

// const myCar = new Car (500);

// myCar.move();



abstract class Notification {
    protected recipient : string;
    
    constructor (recipient : string){
        this.recipient = recipient ;
    }
    abstract send(message: string) : void;
    
}

class EmailNotification extends Notification {
    send(message: string) : void {
        console.log(`Отправка Email на ${this.recipient}: ${message}`);
    }
}

class  SmsNotification extends Notification {
    send(message: string) {
        if (message.length > 100){
            console.log('Ошибка: SMS слишком длинное');
        }else {
            console.log(`Отправка SMS на ${this.recipient}: ${message}`);
        }
    }
}

// const gmail = new EmailNotification ('fddfsd@mail.com')

// gmail.send('тест сообщений')


// const sms = new SmsNotification ('fddfsd@mail.com');

// sms.send('fdddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddfd');



const notifications: Notification []=[
    new EmailNotification('fddfsd@mail.com'),
    new SmsNotification ('+212121212212')
];

for (const notification of notifications){
    notification.send('Привет, это тест!');
}


