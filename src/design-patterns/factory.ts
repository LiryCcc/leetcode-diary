/**
 * 新建用户选择用户权限
 * 如管理员，超级管理员，普通员工等
 * 创建user的工厂
 */

type UserRole = 'superAdmin' | 'admin' | 'user';
type UserPage = 'home' | number;

// 每种用户只能看见特定的页面
class User {
  role: UserRole;
  pages: UserPage[];

  constructor(role: UserRole, pages: UserPage[]) {
    this.role = role;
    this.pages = pages;
  }
  static UserFactory = (role: UserRole): User => {
    switch (role) {
      case 'superAdmin':
        return new User('superAdmin', ['home', 1, 2, 3]);
      case 'admin':
        return new User('admin', ['home', 1, 2, 3]);
      case 'user':
        return new User('user', ['home', 1, 2, 3]);
      default:
        throw new Error('bad args');
    }
  };
}

export default User;
