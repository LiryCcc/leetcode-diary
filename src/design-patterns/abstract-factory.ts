type UserRole = 'superAdmin' | 'admin' | 'editor';
type UserPage = 'home' | number;

class User {
  name: string;
  role: UserRole;
  pages: UserPage[];

  constructor(name: string, role: UserRole, pages: UserPage[]) {
    this.name = name;
    this.role = role;
    this.pages = pages;
  }

  welcome() {
    console.log(`welcome ${this.name}`);
  }
  dataShow() {
    throw new Error('抽象方法需要被实现');
  }
}

class SuperAdmin extends User {
  constructor(name: string) {
    super(name, 'superAdmin', ['home', 1, 2, 3]);
  }
  override dataShow() {
    console.log('superAdmin-dataShow');
  }
  addRight() {}
  addUser() {}
}

class Admin extends User {
  constructor(name: string) {
    super(name, 'admin', ['home', 1, 2]);
  }
  addUser() {}
  override dataShow() {
    console.log('admin-dataShow');
  }
}

class Editor extends User {
  constructor(name: string) {
    super(name, 'editor', ['home', 1]);
  }
  override dataShow() {
    console.log('editor-dataShow');
  }
}

/**
 * 根据传入的职责，return响应的类
 */
const getAbstractUserFactory = (role: UserRole) => {
  switch (role) {
    case 'superAdmin':
      return SuperAdmin;
    case 'admin':
      return Admin;
    case 'editor':
      return Editor;

    default:
      throw new Error('错误');
  }
};
const UserClass = getAbstractUserFactory('editor');
// console.log(UserClass)
const _user = new UserClass('liry');
