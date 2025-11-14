/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface LoginUserDto {
  /** Логин пользователя */
  login: string;
  /** Пароль пользователя */
  password: string;
}

export interface LoginUserResponse {
  /** Идентификатор пользователя */
  userId: string;
  /** Токен пользователя */
  accessToken: string;
  /** Рефреш токен пользователя */
  refreshToken: string;
}

export interface ShortRole {
  /** Наименование */
  name: string;
  /** Идентификатор */
  id: string;
}

export interface GetUserResponse {
  /**
   * Идентификатор пользователя
   * @example "12195a7c-8ec2-4e5e-b630-68aa312aecc9"
   */
  id: string;
  /**
   * Имя пользователя
   * @example "Яся"
   */
  name: string;
  /**
   * Логин пользователя
   * @example "yara"
   */
  login: string;
  /**
   * Телефон пользователя
   * @example "+790000000000"
   */
  phone: string;
  /**
   * Почта пользователя
   * @example "user@mail.ru"
   */
  email: string;
  /**
   * Идентификатор для стора с фото
   * @example "c391f714-98fb-47b4-b012-94f40ca9246f"
   */
  avatarId: string;
  /** Роль пользователя */
  role: ShortRole;
}

export interface LogoutUserResponse {
  /**
   * Статус
   * @example 200
   */
  status:
    | 100
    | 101
    | 102
    | 103
    | 200
    | 201
    | 202
    | 203
    | 204
    | 205
    | 206
    | 207
    | 208
    | 210
    | 300
    | 301
    | 302
    | 303
    | 304
    | 307
    | 308
    | 400
    | 401
    | 402
    | 403
    | 404
    | 405
    | 406
    | 407
    | 408
    | 409
    | 410
    | 411
    | 412
    | 413
    | 414
    | 415
    | 416
    | 417
    | 418
    | 421
    | 422
    | 423
    | 424
    | 428
    | 429
    | 456
    | 500
    | 501
    | 502
    | 503
    | 504
    | 505
    | 507
    | 508;
}

export interface AdminChangePasswordUserDto {
  /** Старый пароль */
  oldPassword: string;
  /** Новый пароль */
  newPassword: string;
}

export interface ChangePasswordUserResponse {
  /** Идентификатор пользователя */
  userId: string;
  /** Токен пользователя */
  accessToken: string;
  /** Рефреш токен пользователя */
  refreshToken: string;
}

export interface RefreshTokenUserResponse {
  /** Идентификатор пользователя */
  userId: string;
  /** Токен пользователя */
  accessToken: string;
  /** Рефреш токен пользователя */
  refreshToken: string;
}

export interface AdminAddSalaryUserDto {
  /**
   * Тип зарплаты
   * @example "FIX"
   */
  type: "FIX" | "SALE_ALL_PRODUCT" | "SALE_OWN_PRODUCT";
  /**
   * Тип оплаты
   * @example "CURRENCY"
   */
  valueType: "CURRENCY" | "PROCENT";
  /**
   * Сумма
   * @example "3"
   */
  val: number;
  /**
   * День зарплаты
   * @example "3"
   */
  day: number;
}

export interface Salary {
  /**
   * Идентификатор пользователя
   * @example "39e10a69-770d-43f3-828a-2957b1468c22"
   */
  id: string;
  /**
   * День зарплаты
   * @example 15
   */
  day: number;
  /**
   * Тип зарплаты
   * @example "FIX"
   */
  type: "FIX" | "SALE_ALL_PRODUCT" | "SALE_OWN_PRODUCT";
  /**
   * Тип оплаты
   * @example "CURRENCY"
   */
  valueType: "CURRENCY" | "PROCENT";
  /**
   * Сумма
   * @example 10
   */
  value: number;
}

export interface AddSalaryUserResponse {
  /**
   * Идентификатор пользователя
   * @example "12195a7c-8ec2-4e5e-b630-68aa312aecc9"
   */
  id: string;
  /**
   * Имя пользователя
   * @example "Яся"
   */
  name: string;
  /** Роль пользователя */
  role: ShortRole;
  /** Массив зарплат */
  salaries: Salary[];
}

export interface AdminChangeRoleUserDto {
  /**
   * Идентификатор роли
   * @example "b53566bb-5d60-4bf1-b821-a8460589f3b4"
   */
  roleId: string;
}

export interface ChangeRoleUserResponse {
  /**
   * Идентификатор пользователя
   * @example "12195a7c-8ec2-4e5e-b630-68aa312aecc9"
   */
  id: string;
  /**
   * Имя пользователя
   * @example "Яся"
   */
  name: string;
  /**
   * Логин пользователя
   * @example "yara"
   */
  login: string;
  /**
   * Телефон пользователя
   * @example "+790000000000"
   */
  phone: string;
  /**
   * Почта пользователя
   * @example "user@mail.ru"
   */
  email: string;
  /**
   * Идентификатор для стора с фото
   * @example "c391f714-98fb-47b4-b012-94f40ca9246f"
   */
  avatarId: string;
  /** Роль пользователя */
  role: ShortRole;
}

export interface CreateUserDto {
  /**
   * Имя пользователя
   * @example "Катя"
   */
  name: string;
  /**
   * Логин пользователя
   * @example "katya"
   */
  login: string;
  /**
   * Телефон пользователя
   * @example "+79000000000"
   */
  phone: string;
  /**
   * Почта пользователя
   * @example "user@mail.ru"
   */
  email: string;
  /**
   * Идентификатор фото из стора
   * @example "a89df871-b843-4d61-86ee-7900673eb71b"
   */
  avatarId?: string;
  /**
   * Идентификатор роли из стора
   * @example "67b59373-1f19-4860-bd7c-9be305029b8c"
   */
  roleId: string;
  /**
   * Пароль
   * @example "password"
   */
  password: string;
}

export interface CreateUserResponse {
  /**
   * Идентификатор пользователя
   * @example "12195a7c-8ec2-4e5e-b630-68aa312aecc9"
   */
  id: string;
  /**
   * Имя пользователя
   * @example "Яся"
   */
  name: string;
  /**
   * Логин пользователя
   * @example "yara"
   */
  login: string;
  /**
   * Телефон пользователя
   * @example "+790000000000"
   */
  phone: string;
  /**
   * Почта пользователя
   * @example "user@mail.ru"
   */
  email: string;
  /**
   * Идентификатор для стора с фото
   * @example "c391f714-98fb-47b4-b012-94f40ca9246f"
   */
  avatarId: string;
  /** Роль пользователя */
  role: ShortRole;
}

export interface AdminEditUserDto {
  /**
   * Имя пользователя
   * @example "Катя"
   */
  name?: string;
  /**
   * Телефон пользователя
   * @example "+79000000000"
   */
  phone?: string;
  /**
   * Почта пользователя
   * @example "user@mail.ru"
   */
  email?: string;
  /**
   * Идентификатор фото из стора
   * @example "a89df871-b843-4d61-86ee-7900673eb71b"
   */
  avatarId?: string;
}

export interface EditUserResponse {
  /**
   * Идентификатор пользователя
   * @example "12195a7c-8ec2-4e5e-b630-68aa312aecc9"
   */
  id: string;
  /**
   * Имя пользователя
   * @example "Яся"
   */
  name: string;
  /**
   * Логин пользователя
   * @example "yara"
   */
  login: string;
  /**
   * Телефон пользователя
   * @example "+790000000000"
   */
  phone: string;
  /**
   * Почта пользователя
   * @example "user@mail.ru"
   */
  email: string;
  /**
   * Идентификатор для стора с фото
   * @example "c391f714-98fb-47b4-b012-94f40ca9246f"
   */
  avatarId: string;
  /** Роль пользователя */
  role: ShortRole;
}

export interface GetAllUsers {
  /**
   * Идентификатор пользователя
   * @example "12195a7c-8ec2-4e5e-b630-68aa312aecc9"
   */
  id: string;
  /**
   * Имя пользователя
   * @example "Яся"
   */
  name: string;
  /** Роль пользователя */
  role: ShortRole;
}

export interface GetAllUsersResponse {
  /**
   * Страница
   * @example "10"
   */
  page: number;
  /**
   * Всего количества
   * @example "10"
   */
  total: number;
  /**
   * Текущая страница
   * @example "10"
   */
  perPage: number;
  /**
   * Всего страниц
   * @example "10"
   */
  pageCount: number;
  /** Массив пользователей */
  data: GetAllUsers[];
}

export interface GetSalaryUserResponse {
  /**
   * Идентификатор пользователя
   * @example "12195a7c-8ec2-4e5e-b630-68aa312aecc9"
   */
  id: string;
  /**
   * Имя пользователя
   * @example "Яся"
   */
  name: string;
  /** Роль пользователя */
  role: ShortRole;
  /** Массив зарплат */
  salaries: Salary[];
}

export interface GetSalaryUsersResponse {
  /**
   * Страница
   * @example "10"
   */
  page: number;
  /**
   * Всего количества
   * @example "10"
   */
  total: number;
  /**
   * Текущая страница
   * @example "10"
   */
  perPage: number;
  /**
   * Всего страниц
   * @example "10"
   */
  pageCount: number;
  /** Массив пользователей с зарплатой */
  data: GetSalaryUserResponse[];
}

export interface AdminRemoveSalaryUserDto {
  /**
   * Идентификаторы зарплат пользователя
   * @example ["e3e2c8f6-4190-404c-a87f-5faaabde1b79"]
   */
  ids: string[];
}

export interface RemoveSalaryUserResponse {
  /**
   * Идентификатор пользователя
   * @example "12195a7c-8ec2-4e5e-b630-68aa312aecc9"
   */
  id: string;
  /**
   * Имя пользователя
   * @example "Яся"
   */
  name: string;
  /** Роль пользователя */
  role: ShortRole;
  /** Массив зарплат */
  salaries: Salary[];
}

export interface RemoveUserResponse {
  /**
   * Статус
   * @example 200
   */
  status: number;
}

export interface GetRolesResponse {
  /**
   * Страница
   * @example "10"
   */
  page: number;
  /**
   * Всего количества
   * @example "10"
   */
  total: number;
  /**
   * Текущая страница
   * @example "10"
   */
  perPage: number;
  /**
   * Всего страниц
   * @example "10"
   */
  pageCount: number;
  /**
   * Массив ролей
   * @example "coo"
   */
  data: ShortRole;
}

export interface GetComponents {
  /**
   * Идентификатор компонента
   * @example "e8a3f868-e42f-4713-8389-933fd3541d46"
   */
  id: string;
  /**
   * Тип компонента
   * @example "ALCOHOL"
   */
  type: "NOTE_ALCOHOL" | "NOTE_ETHEREAL" | "ALCOHOL" | "ETHEREAL";
  /** Название компонента */
  name: string;
}

export interface GetComponentsResponse {
  /**
   * Страница
   * @example "10"
   */
  page: number;
  /**
   * Всего количества
   * @example "10"
   */
  total: number;
  /**
   * Текущая страница
   * @example "10"
   */
  perPage: number;
  /**
   * Всего страниц
   * @example "10"
   */
  pageCount: number;
  /** Список компонентов */
  data: GetComponents[];
}

export interface ComponentItemDto {
  /**
   * Наименование компонента
   * @example "земля"
   */
  name: string;
  /**
   * Тип компонента
   * @example "ALCOHOL"
   */
  type: "NOTE_ALCOHOL" | "NOTE_ETHEREAL" | "ALCOHOL" | "ETHEREAL";
  /**
   * Количество
   * @example 5
   */
  count: number;
}

export interface BatchComponentsDto {
  /**
   * Идентификатор провайдера
   * @example "31186992-fc1c-43c0-b935-135525d6a0fd"
   */
  providerId: string;
  /**
   * Идентификатор чека компонента
   * @example "ac3e1ed8-8d8b-4c9a-a64e-35aec65ac883"
   */
  receiptId?: string;
  /** Список компонентов */
  components: ComponentItemDto[];
}

export interface BatchComponentsResponse {
  /**
   * Количество новых компонентов
   * @example 10
   */
  newComponentCount: number;
  /**
   * Количество старых компонентов
   * @example 10
   */
  oldComponentCount: number;
}

export interface SetFinishComponentDto {
  /**
   * Идентификатор компонента
   * @example "2c70995d-5709-415a-ada7-3f27b1427b0c"
   */
  id: string;
  /**
   * Сколько израсходовали компонента
   * @example 1
   */
  count: number;
  /**
   * Идентификатор чека
   * @example "67f72ef2-80ee-46a2-a65f-6ef9e87c727a"
   */
  receiptId?: string;
}

export interface SetFinishComponentResponse {
  /**
   * Статус удаления
   * @example 200
   */
  status:
    | 100
    | 101
    | 102
    | 103
    | 200
    | 201
    | 202
    | 203
    | 204
    | 205
    | 206
    | 207
    | 208
    | 210
    | 300
    | 301
    | 302
    | 303
    | 304
    | 307
    | 308
    | 400
    | 401
    | 402
    | 403
    | 404
    | 405
    | 406
    | 407
    | 408
    | 409
    | 410
    | 411
    | 412
    | 413
    | 414
    | 415
    | 416
    | 417
    | 418
    | 421
    | 422
    | 423
    | 424
    | 428
    | 429
    | 456
    | 500
    | 501
    | 502
    | 503
    | 504
    | 505
    | 507
    | 508;
}

export interface CreateTrackDto {
  /**
   * Короткий трек ID
   * @example "878329dd-8caa-463f-a5da-8c15f909a416"
   */
  shortTrackId: string;
  /**
   * Полный трек ID
   * @example "5be2047f-9a19-4fb2-ab46-4e0940551066"
   */
  fullTrackId?: string;
}

export interface CreateTrackResponse {
  /**
   * Идентификатор трека
   * @example "8b7427fe-dd82-47ab-8a48-6f71dcd50f4f"
   */
  id: string;
  /**
   * Короткий трек ID
   * @example "1560c590-0174-479b-bdf0-d54793455b41"
   */
  shortTrackId: string;
  /**
   * Полный трек ID
   * @example "c84675f8-64ce-4cad-b89f-61fb9c6b359e"
   */
  fullTrackId?: string;
}

export interface GetTrackResponse {
  /**
   * Идентификатор музыки
   * @example "318e09d5-1ffb-41e4-a483-da9450f7d117"
   */
  id: string;
  /**
   * Идентификатор на стор к превью трека
   * @example "65143a17-1b0e-4554-826d-bc87519a4ba7"
   */
  shortTrackId: string;
  /**
   * Идентификатор на стор к полному треку
   * @example "01de5785-4e7b-4a9a-abb0-010ef78fb5cb"
   */
  fullTrackId: string;
}

export interface GetTracksResponse {
  /**
   * Страница
   * @example "10"
   */
  page: number;
  /**
   * Всего количества
   * @example "10"
   */
  total: number;
  /**
   * Текущая страница
   * @example "10"
   */
  perPage: number;
  /**
   * Всего страниц
   * @example "10"
   */
  pageCount: number;
  /** Список треков */
  data: GetTrackResponse[];
}

export interface RemoveTrackResponse {
  /**
   * Статус
   * @example 200
   */
  status:
    | 100
    | 101
    | 102
    | 103
    | 200
    | 201
    | 202
    | 203
    | 204
    | 205
    | 206
    | 207
    | 208
    | 210
    | 300
    | 301
    | 302
    | 303
    | 304
    | 307
    | 308
    | 400
    | 401
    | 402
    | 403
    | 404
    | 405
    | 406
    | 407
    | 408
    | 409
    | 410
    | 411
    | 412
    | 413
    | 414
    | 415
    | 416
    | 417
    | 418
    | 421
    | 422
    | 423
    | 424
    | 428
    | 429
    | 456
    | 500
    | 501
    | 502
    | 503
    | 504
    | 505
    | 507
    | 508;
}

export interface CreateMusicDto {
  /**
   * Идентификатор трека
   * @example "0d67d923-f364-4e35-a4b8-8722bdc173e4"
   */
  trackId?: string;
  /**
   * Название музыки
   * @example "Ambient Sounds"
   */
  name: string;
  /**
   * Тип музыки
   * @example "TRACK"
   */
  type: "TRACK" | "ALBUM";
}

export interface CreateMusicResponse {
  /**
   * Идентификатор музыки
   * @example "030d829f-4555-4567-902a-63b51eda7347"
   */
  id: string;
  /**
   * Идентификатор трека
   * @example "9f40cdf0-93c3-4cd3-bd10-4744f040eda3"
   */
  trackId?: string;
  /**
   * Название музыки
   * @example "Ambient Sounds"
   */
  name: string;
  /**
   * Тип музыки
   * @example "TRACK"
   */
  type: "TRACK" | "ALBUM";
}

export interface GetMusics {
  /**
   * Идентификатор музыки
   * @example "44b17e75-7c55-4ce9-a7be-d48b301c6d88"
   */
  id: string;
  /**
   * Название трека/альбома
   * @example "ambient"
   */
  name: string;
}

export interface GetMusicsResponse {
  /**
   * Страница
   * @example "10"
   */
  page: number;
  /**
   * Всего количества
   * @example "10"
   */
  total: number;
  /**
   * Текущая страница
   * @example "10"
   */
  perPage: number;
  /**
   * Всего страниц
   * @example "10"
   */
  pageCount: number;
  /** Список музыки */
  data: GetMusics[];
}

export interface GetMusicByIdResponse {
  /**
   * Идентификатор музыки
   * @example "44b17e75-7c55-4ce9-a7be-d48b301c6d88"
   */
  id: string;
  /**
   * Название трека/альбома
   * @example "ambient"
   */
  name: string;
  /** Трек */
  track: GetTrackResponse;
}

export interface RemoveMusicResponse {
  /**
   * Статус удаления
   * @example 200
   */
  status:
    | 100
    | 101
    | 102
    | 103
    | 200
    | 201
    | 202
    | 203
    | 204
    | 205
    | 206
    | 207
    | 208
    | 210
    | 300
    | 301
    | 302
    | 303
    | 304
    | 307
    | 308
    | 400
    | 401
    | 402
    | 403
    | 404
    | 405
    | 406
    | 407
    | 408
    | 409
    | 410
    | 411
    | 412
    | 413
    | 414
    | 415
    | 416
    | 417
    | 418
    | 421
    | 422
    | 423
    | 424
    | 428
    | 429
    | 456
    | 500
    | 501
    | 502
    | 503
    | 504
    | 505
    | 507
    | 508;
}

export interface CreatePerfumeComponent {
  /**
   * Идентификатор компонента
   * @example "1594ec6e-50d8-4d72-b840-8ee97be3f0e2"
   */
  id: string;
  /**
   * Индекс компонента в парфюме
   * @example 1
   */
  index: number;
  /**
   * Уровень компонента в парфюме
   * @example "MIDDLE"
   */
  lvl: "TOP" | "MIDDLE" | "BOTTOM" | "ARRANGEMENT";
  /**
   * Объем компонента
   * @example 1
   */
  volume: number;
}

export interface AdminCreatePerfumeDto {
  /**
   * Для кого парфюм
   * @example "UNISEX"
   */
  sex: "MAN" | "WOMEN" | "UNISEX";
  /**
   * Описание автора
   * @example "Свежий и легкий аромат для повседневного использования"
   */
  authorDescription: string;
  /** Компоненты в парфюме */
  components: CreatePerfumeComponent[];
}

export interface CreatePerfumeResponse {
  /**
   * Идентификатор парфюма
   * @example "d946d676-77c2-483f-9319-57bd6fcb465f"
   */
  id: string;
  /**
   * Идентификатор пользователя
   * @example "a1e7c185-1da4-4419-b1b9-3c0574a8d8d7"
   */
  authorId: string;
  /**
   * Пол для парфюма
   * @example "UNISEX"
   */
  sex: "MAN" | "WOMEN" | "UNISEX";
  /**
   * Описание автора
   * @example "Свежий и легкий аромат для повседневного использования"
   */
  authorDescription: string;
  /**
   * Статус парфюма
   * @example "DRAFT"
   */
  status: "DRAFT" | "PUBLISH";
  /** Компоненты в парфюме */
  components: CreatePerfumeComponent[];
}

export interface GetPerfume {
  /**
   * Идентификатор парфюма
   * @example "8ae3cb53-08a8-4632-afa9-ee5e2f0f11c4"
   */
  id: string;
  /**
   * Имя пользователя
   * @example "Яся"
   */
  authorName: string;
  /**
   * Название парфюма
   * @example "Подростковый максимализм"
   */
  name: string;
  /**
   * Описание автора
   * @example "Свежий и легкий аромат для повседневного использования"
   */
  authorDescription: string;
  /**
   * Статус парфюма
   * @example "PUBLISH"
   */
  status: "DRAFT" | "PUBLISH";
}

export interface GetPerfumesResponse {
  /**
   * Страница
   * @example "10"
   */
  page: number;
  /**
   * Всего количества
   * @example "10"
   */
  total: number;
  /**
   * Текущая страница
   * @example "10"
   */
  perPage: number;
  /**
   * Всего страниц
   * @example "10"
   */
  pageCount: number;
  /** Список парфюмов */
  data: GetPerfume[];
}

export interface GetComponent {
  /**
   * Идентификатор компонента
   * @example "e8a3f868-e42f-4713-8389-933fd3541d46"
   */
  id: string;
  /**
   * Идентификатор провайдера
   * @example "a967917f-55f8-4ce4-a9c6-0acf79077d97"
   */
  providerId: string;
  /**
   * Тип компонента
   * @example "ALCOHOL"
   */
  type: "NOTE_ALCOHOL" | "NOTE_ETHEREAL" | "ALCOHOL" | "ETHEREAL";
  /** Название компонента */
  name: string;
  /** Описание компонента */
  description: string;
  /**
   * Объем компонента
   * @example 5
   */
  volume: number;
  /**
   * Индекс компонента в парфюме
   * @example 5
   */
  index: number;
  /**
   * Уровень компонента в парфюме
   * @example "MIDDLE"
   */
  lvl: "TOP" | "MIDDLE" | "BOTTOM" | "ARRANGEMENT";
}

export interface GetPerfumeByIdResponse {
  /**
   * Идентификатор парфюма
   * @example "8ae3cb53-08a8-4632-afa9-ee5e2f0f11c4"
   */
  id: string;
  /**
   * Идентификатор пользователя
   * @example "3d479fc0-80d6-4c91-a40d-0b6e78f28c15"
   */
  authorId: string;
  /**
   * Имя пользователя
   * @example "Яся"
   */
  authorName: string;
  /**
   * Название парфюма
   * @example "Подростковый максимализм"
   */
  name: string;
  /**
   * Пол для парфюма
   * @example "UNISEX"
   */
  sex: "MAN" | "WOMEN" | "UNISEX";
  /**
   * Описание автора
   * @example "Свежий и легкий аромат для повседневного использования"
   */
  authorDescription: string;
  /**
   * Статус парфюма
   * @example "PUBLISH"
   */
  status: "DRAFT" | "PUBLISH";
  /**
   * Объем парфюма в миллилитрах
   * @example 10
   */
  volume: number;
  /** Список компонентов парфюма */
  components: GetComponent[];
}

export interface EditPerfumeDto {
  /**
   * Для кого парфюм
   * @example "UNISEX"
   */
  sex: "MAN" | "WOMEN" | "UNISEX";
  /**
   * Описание автора
   * @example "Свежий и легкий аромат для повседневного использования"
   */
  authorDescription: string;
  /** Компоненты в парфюме */
  components: CreatePerfumeComponent[];
  /**
   * Идентификатор парфюма
   * @example "6dddd6b1-2429-471b-b4eb-f5ed2d5befb4"
   */
  id: string;
}

export interface EditPerfumeResponse {
  /**
   * Идентификатор парфюма
   * @example "2cb3fe12-618c-458d-84d1-4d94361a0402"
   */
  id: string;
  /**
   * Идентификатор пользователя
   * @example "270391a8-c4fb-4e1c-bb8f-1321a689dae3"
   */
  authorId: string;
  /**
   * Пол для парфюма
   * @example "UNISEX"
   */
  sex: "MAN" | "WOMEN" | "UNISEX";
  /**
   * Описание автора
   * @example "Свежий и легкий аромат для повседневного использования"
   */
  authorDescription: string;
  /**
   * Статус парфюма
   * @example "DRAFT"
   */
  status: "DRAFT" | "PUBLISH";
}

export interface ChangeStatusPerfumeDto {
  /**
   * Идентификатор парфюма
   * @example "fa53f941-e5d1-4b80-8f0a-03b44f5c89e8"
   */
  id: string;
  /**
   * Новый статус парфюма
   * @example "PUBLISH"
   */
  status: "DRAFT" | "PUBLISH";
}

export interface ChangeStatusPerfumeResponse {
  /**
   * Идентификатор парфюма
   * @example "fb049107-799b-4f07-9bae-a17f6bb28fa0"
   */
  id: string;
  /**
   * Статус парфюма
   * @example "PUBLISH"
   */
  status: "DRAFT" | "PUBLISH";
}

export interface CreateProductDto {
  /**
   * Является ли продукт коллекцией
   * @example true
   */
  isCollection?: boolean;
  /**
   * Идентификатор музыки
   * @example "413e86fa-8786-45fe-9427-bea51dea426d"
   */
  musicId: string;
  /**
   * Идентификатор парфюма
   * @example "0260af9e-a7d6-4bf6-b934-bbefe2fa6358"
   */
  perfumeId: string;
  /**
   * Текущая цена
   * @example 99.99
   */
  currentPrice: number;
  /**
   * Название продукта
   * @example "Весенний аромат"
   */
  name: string;
  /**
   * Описание продукта
   * @example "Свежий и легкий аромат"
   */
  description: string;
}

export interface CreateProductResponse {
  /**
   * Идентификатор продукта
   * @example "a46c6cac-d16f-4871-83d1-ce539d02ab4c"
   */
  id: string;
  /**
   * Является ли продукт коллекцией
   * @example true
   */
  isCollection: boolean;
  /**
   * Идентификатор музыки
   * @example "c66c6255-7a5f-40d1-a98a-483942fa5090"
   */
  musicId: string;
  /**
   * Текущая цена
   * @example 99.99
   */
  currentPrice: number;
  /**
   * Название продукта
   * @example "Весенний аромат"
   */
  name: string;
  /**
   * Описание продукта
   * @example "Свежий и легкий аромат"
   */
  description: string;
}

export interface GetProductCollection {
  /**
   * Идентификатор коллекции
   * @example "98f627ab-423e-4064-bd2f-4d648a94103e"
   */
  id: string;
  /**
   * Наименование коллекции
   * @example "Gamma"
   */
  name: string;
  /**
   * Описание коллекции
   * @example "PUBLISH"
   */
  status: "DRAFT" | "PENDING" | "PUBLISH";
}

export interface GetProductPerfume {
  /**
   * Идентификатор парфюма
   * @example "8ae3cb53-08a8-4632-afa9-ee5e2f0f11c4"
   */
  id: string;
  /**
   * Идентификатор пользователя
   * @example "3d479fc0-80d6-4c91-a40d-0b6e78f28c15"
   */
  authorId: string;
  /**
   * Пол для парфюма
   * @example "UNISEX"
   */
  sex: "MAN" | "WOMEN" | "UNISEX";
  /**
   * Объем парфюма в миллилитрах
   * @example 10
   */
  volume: number;
}

export interface GetProductByIdResponse {
  /**
   * Идентификатор продукта
   * @example "59dd94ba-458b-4b8e-b8c5-0cd8467a2a87"
   */
  id: string;
  /**
   * Продукт из коллекции или нет
   * @example true
   */
  isCollection: boolean;
  /** Коллекция */
  collection: GetProductCollection;
  /**
   * Сумма одного продукта
   * @example 5000
   */
  currentPrice: number;
  /**
   * Наименование продукта
   * @example "Glissando"
   */
  name: string;
  /**
   * Описание продукта
   * @example "— Скольжение пальцев по клавишам, перелив, плавность, неуловимая точка между вдохом и выдохом
   *
   * Это парфюмерная метафора непрерывности: то, что не позволяет застыть, а ведёт дальше, мягко, но необратимо"
   */
  description: string;
  /** Композиция продукта */
  music: GetMusicByIdResponse;
  /**
   * Экземпляров продукта
   * @example 7
   */
  count: number;
  /**
   * Тип продукта
   * @example "PERFUME"
   */
  entity: string;
  /** Парфюм */
  perfume: GetProductPerfume;
}

export interface CreateProviderDto {
  /**
   * Название поставщика
   * @example "Chanel"
   */
  name: string;
  /**
   * Адрес поставщика
   * @example "123 Rue de Rivoli, Paris, France"
   */
  address?: string;
  /**
   * Сайт поставщика
   * @example "https://www.chanel.com"
   */
  site?: string;
}

export interface CreateProviderResponse {
  /**
   * Идентификатор поставщика
   * @example "04ab2d01-0571-4d35-bd97-7000160d03bf"
   */
  id: string;
  /**
   * Название поставщика
   * @example "Chanel"
   */
  name: string;
  /**
   * Адрес поставщика
   * @example "123 Rue de Rivoli, Paris, France"
   */
  address?: string;
  /**
   * Сайт поставщика
   * @example "https://www.chanel.com"
   */
  site?: string;
}

export interface GetProviders {
  /**
   * Идентификатор поставщика
   * @example "0dc394b8-da3e-4b7c-8b38-ba41889c1e4f"
   */
  id: string;
  /**
   * Наименовае поставщика
   * @example "Pro.candle"
   */
  name: string;
}

export interface GetProvidersResponse {
  /**
   * Страница
   * @example "10"
   */
  page: number;
  /**
   * Всего количества
   * @example "10"
   */
  total: number;
  /**
   * Текущая страница
   * @example "10"
   */
  perPage: number;
  /**
   * Всего страниц
   * @example "10"
   */
  pageCount: number;
  /** Список поставщиков */
  data: GetProviders[];
}

export interface GetProviderByIdResponse {
  /**
   * Идентификатор поставщика
   * @example "0dc394b8-da3e-4b7c-8b38-ba41889c1e4f"
   */
  id: string;
  /**
   * Наименовае поставщика
   * @example "Pro.candle"
   */
  name: string;
  /**
   * Адрес поставщика
   * @example "12-я красноармейская ул., 26"
   */
  address: string;
  /**
   * Сайт поставщика
   * @example "https://procandle.store"
   */
  site: string;
}

export interface RemoveProviderResponse {
  /**
   * Статус удаления
   * @example 200
   */
  status:
    | 100
    | 101
    | 102
    | 103
    | 200
    | 201
    | 202
    | 203
    | 204
    | 205
    | 206
    | 207
    | 208
    | 210
    | 300
    | 301
    | 302
    | 303
    | 304
    | 307
    | 308
    | 400
    | 401
    | 402
    | 403
    | 404
    | 405
    | 406
    | 407
    | 408
    | 409
    | 410
    | 411
    | 412
    | 413
    | 414
    | 415
    | 416
    | 417
    | 418
    | 421
    | 422
    | 423
    | 424
    | 428
    | 429
    | 456
    | 500
    | 501
    | 502
    | 503
    | 504
    | 505
    | 507
    | 508;
}

export interface CreateCollectionDto {
  /**
   * Название коллекции
   * @example "Gamma"
   */
  name: string;
  /**
   * Описание коллекции
   * @example "Лиммитированная коллекция чувственных образов"
   */
  description: string;
}

export interface CreateCollectionResponse {
  /**
   * Идентификатор коллекции
   * @example "354209fd-d7fb-4fb9-a4ea-499b21a43b66"
   */
  id: string;
  /**
   * Название коллекции
   * @example "Весенняя коллекция 2024"
   */
  name: string;
  /**
   * Описание коллекции
   * @example "Свежие ароматы для весеннего сезона"
   */
  description: string;
  /**
   * Статус коллекции
   * @example "DRAFT"
   */
  status: "DRAFT" | "PENDING" | "PUBLISH";
}

export interface GetCollections {
  /**
   * Идентификатор коллекции
   * @example "98f627ab-423e-4064-bd2f-4d648a94103e"
   */
  id: string;
  /**
   * Наименование коллекции
   * @example "Gamma"
   */
  name: string;
  /**
   * Описание коллекции
   * @example "Коллекция чувственных образов"
   */
  description: string;
  /**
   * Описание коллекции
   * @example "PUBLISH"
   */
  status: "DRAFT" | "PENDING" | "PUBLISH";
}

export interface GetCollectionsResponse {
  /**
   * Страница
   * @example "10"
   */
  page: number;
  /**
   * Всего количества
   * @example "10"
   */
  total: number;
  /**
   * Текущая страница
   * @example "10"
   */
  perPage: number;
  /**
   * Всего страниц
   * @example "10"
   */
  pageCount: number;
  /** Список коллекций */
  data: GetCollections[];
}

export interface GetCollectionByIdResponse {
  /**
   * Идентификатор коллекции
   * @example "98f627ab-423e-4064-bd2f-4d648a94103e"
   */
  id: string;
  /**
   * Наименование коллекции
   * @example "Gamma"
   */
  name: string;
  /**
   * Описание коллекции
   * @example "Коллекция чувственных образов"
   */
  description: string;
  /**
   * Описание коллекции
   * @example "PUBLISH"
   */
  status: "DRAFT" | "PENDING" | "PUBLISH";
  /**
   * Массив идентификаторов на стор
   * @example ["3657bc16-43cb-4937-b383-1fe25a5c5b7a","07405c44-6da0-48a7-8f25-b1130368b313"]
   */
  imageIds: string;
}

export interface ChangeStatusOfCollectionDto {
  /**
   * Идентификатор коллекции
   * @example "f4bb0439-f991-4127-89d2-1965ad1c2150"
   */
  id: string;
  /**
   * Новый статус коллекции
   * @example "PUBLISH"
   */
  status: "DRAFT" | "PENDING" | "PUBLISH";
}

export interface ChangeStatusOfCollectionResponse {
  /**
   * Идентификатор коллекции
   * @example "76182647-bab3-4274-bfc6-0d3f5a7d426b"
   */
  id: string;
  /**
   * Статус коллекции
   * @example "PUBLISH"
   */
  status: "DRAFT" | "PENDING" | "PUBLISH";
}

export interface RemoveCollectionResponse {
  /**
   * Статус удаления
   * @example 200
   */
  status:
    | 100
    | 101
    | 102
    | 103
    | 200
    | 201
    | 202
    | 203
    | 204
    | 205
    | 206
    | 207
    | 208
    | 210
    | 300
    | 301
    | 302
    | 303
    | 304
    | 307
    | 308
    | 400
    | 401
    | 402
    | 403
    | 404
    | 405
    | 406
    | 407
    | 408
    | 409
    | 410
    | 411
    | 412
    | 413
    | 414
    | 415
    | 416
    | 417
    | 418
    | 421
    | 422
    | 423
    | 424
    | 428
    | 429
    | 456
    | 500
    | 501
    | 502
    | 503
    | 504
    | 505
    | 507
    | 508;
}

export interface AddProductForCollectionDto {
  /**
   * Идентификатор продукта
   * @example "1be955c6-763b-41bd-a86a-4ce68d976d49"
   */
  productId: string;
  /**
   * Идентификатор коллекции
   * @example "d9077b16-4782-482d-8d4b-c547ad94ffeb"
   */
  collectionId: string;
  /**
   * Индекс элемента в коллекции
   * @example 1
   */
  index: number;
  /**
   * Идентификаторы изображений в сторе
   * @example ["4ecf119c-9912-4436-9af9-6a3d9509f491","491662c5-abf4-442e-b69d-f3def6075b32"]
   */
  imageIds: string[];
}

export interface AddProductForCollectionResponse {
  /**
   * Идентификатор элемента коллекции
   * @example "9cc9ecea-dda1-4f46-b38a-313b3e5c60b1"
   */
  id: string;
  /**
   * Идентификатор продукта
   * @example "27a06486-bc3d-475b-9afe-ed5671d05672"
   */
  productId: string;
  /**
   * Идентификатор коллекции
   * @example "921cd4ef-44d4-40a2-8f77-56d12f726267"
   */
  collectionId: string;
  /**
   * Индекс элемента в коллекции
   * @example 1
   */
  index: number;
  /**
   * Идентификаторы изображений
   * @example ["a3728010-720f-4d50-9bb1-7e170a24fce2","6f1f0fd0-4bd0-4559-8aea-c3c1ba8bcbcb"]
   */
  imageIds: string[];
}

export interface RemoveProductFromCollectionResponse {
  /**
   * Статус удаления
   * @example 200
   */
  status:
    | 100
    | 101
    | 102
    | 103
    | 200
    | 201
    | 202
    | 203
    | 204
    | 205
    | 206
    | 207
    | 208
    | 210
    | 300
    | 301
    | 302
    | 303
    | 304
    | 307
    | 308
    | 400
    | 401
    | 402
    | 403
    | 404
    | 405
    | 406
    | 407
    | 408
    | 409
    | 410
    | 411
    | 412
    | 413
    | 414
    | 415
    | 416
    | 417
    | 418
    | 421
    | 422
    | 423
    | 424
    | 428
    | 429
    | 456
    | 500
    | 501
    | 502
    | 503
    | 504
    | 505
    | 507
    | 508;
}

export interface GetArticles {
  /** Идентификатор статьи */
  id: string;
  /** Заголовок статьи */
  title: string;
  /** Контент статьи */
  content: string;
  /** Идентификатор автора статьи */
  authorId: string;
  /** Имя автора статьи */
  authorName: string;
  /**
   * Дата публикации статьи
   * @format date-time
   */
  publishedAt: string;
  /**
   * Дата обновления статьи
   * @format date-time
   */
  updatedAt: string;
  /**
   * Дата создания статьи
   * @format date-time
   */
  createdAt: string;
  /** Статус статьи */
  status: "DRAFT" | "PUBLISHED";
}

export interface GetArticlesResponse {
  /**
   * Страница
   * @example "10"
   */
  page: number;
  /**
   * Всего количества
   * @example "10"
   */
  total: number;
  /**
   * Текущая страница
   * @example "10"
   */
  perPage: number;
  /**
   * Всего страниц
   * @example "10"
   */
  pageCount: number;
  /** Статьи */
  data: GetArticles[];
}

export interface GetArticleByIdResponse {
  /** Идентификатор статьи */
  id: string;
  /** Заголовок статьи */
  title: string;
  /** Описание статьи */
  description: string;
  /** Контент статьи */
  content: string;
  /** Идентификатор автора статьи */
  authorId: string;
  /** Имя автора статьи */
  authorName: string;
  /**
   * Дата публикации статьи
   * @format date-time
   */
  publishedAt: string;
  /**
   * Дата обновления статьи
   * @format date-time
   */
  updatedAt: string;
  /**
   * Дата создания статьи
   * @format date-time
   */
  createdAt: string;
  /** Статус статьи */
  status: "DRAFT" | "PUBLISHED";
}

export interface DeleteArticleResponse {
  /** @example 200 */
  status:
    | 100
    | 101
    | 102
    | 103
    | 200
    | 201
    | 202
    | 203
    | 204
    | 205
    | 206
    | 207
    | 208
    | 210
    | 300
    | 301
    | 302
    | 303
    | 304
    | 307
    | 308
    | 400
    | 401
    | 402
    | 403
    | 404
    | 405
    | 406
    | 407
    | 408
    | 409
    | 410
    | 411
    | 412
    | 413
    | 414
    | 415
    | 416
    | 417
    | 418
    | 421
    | 422
    | 423
    | 424
    | 428
    | 429
    | 456
    | 500
    | 501
    | 502
    | 503
    | 504
    | 505
    | 507
    | 508;
}

export interface AdminEditArticleDto {
  /** Заголовок статьи */
  title: string;
  /** Описание статьи */
  description: string;
  /**
   * Безопасный контент статьи
   * @example "<p> test </p>"
   */
  content: string;
}

export interface EditArticleResponse {
  /**
   * Статус
   * @example 200
   */
  status:
    | 100
    | 101
    | 102
    | 103
    | 200
    | 201
    | 202
    | 203
    | 204
    | 205
    | 206
    | 207
    | 208
    | 210
    | 300
    | 301
    | 302
    | 303
    | 304
    | 307
    | 308
    | 400
    | 401
    | 402
    | 403
    | 404
    | 405
    | 406
    | 407
    | 408
    | 409
    | 410
    | 411
    | 412
    | 413
    | 414
    | 415
    | 416
    | 417
    | 418
    | 421
    | 422
    | 423
    | 424
    | 428
    | 429
    | 456
    | 500
    | 501
    | 502
    | 503
    | 504
    | 505
    | 507
    | 508;
}

export interface AdminCreateArticleDto {
  /** Заголовок статьи */
  title: string;
  /** Описание статьи */
  description: string;
  /**
   * Безопасный контент статьи
   * @example "<p> test </p>"
   */
  content: string;
}

export interface CreateArticleResponse {
  /** Идентификатор статьи */
  id: string;
  /** Заголовок статьи */
  title: string;
  /** Описание статьи */
  description: string;
  /** Контент статьи */
  content: string;
  /** Идентификатор автора статьи */
  authorId: string;
  /** Имя автора статьи */
  authorName: string;
  /**
   * Дата публикации статьи
   * @format date-time
   */
  publishedAt: string;
  /**
   * Дата обновления статьи
   * @format date-time
   */
  updatedAt: string;
  /**
   * Дата создания статьи
   * @format date-time
   */
  createdAt: string;
  /** Статус статьи */
  status: "DRAFT" | "PUBLISHED";
}

export interface PublishArticleByIdResponse {
  /**
   * Статус
   * @example 200
   */
  status:
    | 100
    | 101
    | 102
    | 103
    | 200
    | 201
    | 202
    | 203
    | 204
    | 205
    | 206
    | 207
    | 208
    | 210
    | 300
    | 301
    | 302
    | 303
    | 304
    | 307
    | 308
    | 400
    | 401
    | 402
    | 403
    | 404
    | 405
    | 406
    | 407
    | 408
    | 409
    | 410
    | 411
    | 412
    | 413
    | 414
    | 415
    | 416
    | 417
    | 418
    | 421
    | 422
    | 423
    | 424
    | 428
    | 429
    | 456
    | 500
    | 501
    | 502
    | 503
    | 504
    | 505
    | 507
    | 508;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title api-admin
 * @version 1.0
 * @contact
 *
 * Api for admin
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  auth = {
    /**
     * @description Вход
     *
     * @tags Авторизация
     * @name AuthControllerLoginUser
     * @request POST:/auth
     */
    authControllerLoginUser: (data: LoginUserDto, params: RequestParams = {}) =>
      this.request<LoginUserResponse, any>({
        path: `/auth`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Получить профиль
     *
     * @tags Авторизация
     * @name AuthControllerGetProfile
     * @request GET:/auth
     */
    authControllerGetProfile: (params: RequestParams = {}) =>
      this.request<GetUserResponse, any>({
        path: `/auth`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description Выход
     *
     * @tags Авторизация
     * @name AuthControllerLogoutUser
     * @request POST:/auth/logout
     */
    authControllerLogoutUser: (params: RequestParams = {}) =>
      this.request<LogoutUserResponse, any>({
        path: `/auth/logout`,
        method: "POST",
        format: "json",
        ...params,
      }),

    /**
     * @description Изменить пароль
     *
     * @tags Авторизация
     * @name AuthControllerChangePasswordUser
     * @request PUT:/auth/change-password
     */
    authControllerChangePasswordUser: (
      data: AdminChangePasswordUserDto,
      params: RequestParams = {},
    ) =>
      this.request<ChangePasswordUserResponse, any>({
        path: `/auth/change-password`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Обновить токен
     *
     * @tags Авторизация
     * @name AuthControllerRefreshTokenUser
     * @request POST:/auth/refresh-token
     */
    authControllerRefreshTokenUser: (params: RequestParams = {}) =>
      this.request<RefreshTokenUserResponse, any>({
        path: `/auth/refresh-token`,
        method: "POST",
        format: "json",
        ...params,
      }),
  };
  users = {
    /**
     * @description Добавить зарплату пользователю
     *
     * @tags Пользователи
     * @name UserControllerAddSalaryUser
     * @request POST:/users/{id}/salary
     */
    userControllerAddSalaryUser: (
      id: string,
      data: AdminAddSalaryUserDto,
      params: RequestParams = {},
    ) =>
      this.request<AddSalaryUserResponse, any>({
        path: `/users/${id}/salary`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Получить пользователя с зарплатой
     *
     * @tags Пользователи
     * @name UserControllerGetSalaryUser
     * @request GET:/users/{id}/salary
     */
    userControllerGetSalaryUser: (id: string, params: RequestParams = {}) =>
      this.request<GetSalaryUserResponse, any>({
        path: `/users/${id}/salary`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description Удалить зарплату пользователя
     *
     * @tags Пользователи
     * @name UserControllerRemoveSalaryUser
     * @request DELETE:/users/{id}/salary
     */
    userControllerRemoveSalaryUser: (
      id: string,
      data: AdminRemoveSalaryUserDto,
      params: RequestParams = {},
    ) =>
      this.request<RemoveSalaryUserResponse, any>({
        path: `/users/${id}/salary`,
        method: "DELETE",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Изменить роль пользователя
     *
     * @tags Пользователи
     * @name UserControllerChangeRoleUser
     * @request POST:/users/{id}/role
     */
    userControllerChangeRoleUser: (
      id: string,
      data: AdminChangeRoleUserDto,
      params: RequestParams = {},
    ) =>
      this.request<ChangeRoleUserResponse, any>({
        path: `/users/${id}/role`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Создать пользователя
     *
     * @tags Пользователи
     * @name UserControllerCreateUser
     * @request POST:/users
     */
    userControllerCreateUser: (
      data: CreateUserDto,
      params: RequestParams = {},
    ) =>
      this.request<CreateUserResponse, any>({
        path: `/users`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Получить пользователей
     *
     * @tags Пользователи
     * @name UserControllerGetAll
     * @request GET:/users
     */
    userControllerGetAll: (
      query: {
        /**
         * Лимит
         * @example 10
         */
        limit: number;
        /**
         * Страница
         * @example 1
         */
        page: number;
        /** Поисковый запрос */
        search?: string;
        /** Идентификаторы пользователей */
        ids?: string[];
      },
      params: RequestParams = {},
    ) =>
      this.request<GetAllUsersResponse, any>({
        path: `/users`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Редактировать пользователя
     *
     * @tags Пользователи
     * @name UserControllerEditUser
     * @request PUT:/users/{id}
     */
    userControllerEditUser: (
      id: string,
      data: AdminEditUserDto,
      params: RequestParams = {},
    ) =>
      this.request<EditUserResponse, any>({
        path: `/users/${id}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Получить пользователя
     *
     * @tags Пользователи
     * @name UserControllerGetUser
     * @request GET:/users/{id}
     */
    userControllerGetUser: (id: string, params: RequestParams = {}) =>
      this.request<GetUserResponse, any>({
        path: `/users/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description Удалить пользователя
     *
     * @tags Пользователи
     * @name UserControllerRemoveUser
     * @request DELETE:/users/{id}
     */
    userControllerRemoveUser: (id: string, params: RequestParams = {}) =>
      this.request<RemoveUserResponse, any>({
        path: `/users/${id}`,
        method: "DELETE",
        format: "json",
        ...params,
      }),

    /**
     * @description Получить пользователей с зарплатой
     *
     * @tags Пользователи
     * @name UserControllerGetSalaryUsers
     * @request GET:/users/salary
     */
    userControllerGetSalaryUsers: (
      query: {
        /**
         * Лимит
         * @example 10
         */
        limit: number;
        /**
         * Страница
         * @example 1
         */
        page: number;
        /**
         * Поиск
         * @example "яся"
         */
        search: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<GetSalaryUsersResponse, any>({
        path: `/users/salary`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
  };
  roles = {
    /**
     * @description Получить роли
     *
     * @tags Роли
     * @name RoleControllerGetRoles
     * @request GET:/roles
     */
    roleControllerGetRoles: (
      query: {
        /**
         * Лимит
         * @example 10
         */
        limit: number;
        /**
         * Страница
         * @example 1
         */
        page: number;
        /**
         * Поиск
         * @example "coo"
         */
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<GetRolesResponse, any>({
        path: `/roles`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
  };
  components = {
    /**
     * @description Получить список компонентов
     *
     * @tags Компоненты
     * @name ComponentControllerGetComponents
     * @request GET:/components
     */
    componentControllerGetComponents: (
      query: {
        /**
         * Лимит
         * @example 10
         */
        limit: number;
        /**
         * Страница
         * @example 1
         */
        page: number;
        /**
         * Поиск по названию
         * @example "компонентов"
         */
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<GetComponentsResponse, any>({
        path: `/components`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Создание/добавления компонентов
     *
     * @tags Компоненты
     * @name ComponentControllerBatchComponents
     * @request POST:/components/batch
     */
    componentControllerBatchComponents: (
      data: BatchComponentsDto,
      params: RequestParams = {},
    ) =>
      this.request<BatchComponentsResponse, any>({
        path: `/components/batch`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Расход компонента
     *
     * @tags Компоненты
     * @name ComponentControllerSpentComponent
     * @request POST:/components/spent
     */
    componentControllerSpentComponent: (
      data: SetFinishComponentDto,
      params: RequestParams = {},
    ) =>
      this.request<SetFinishComponentResponse, any>({
        path: `/components/spent`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
  };
  music = {
    /**
     * @description Создать трек
     *
     * @tags Музыка
     * @name MusicControllerCreateTrack
     * @request POST:/music/track
     */
    musicControllerCreateTrack: (
      data: CreateTrackDto,
      params: RequestParams = {},
    ) =>
      this.request<CreateTrackResponse, any>({
        path: `/music/track`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Получить список треков
     *
     * @tags Музыка
     * @name MusicControllerGetTracks
     * @request GET:/music/track
     */
    musicControllerGetTracks: (
      query: {
        /**
         * Лимит
         * @example 10
         */
        limit: number;
        /**
         * Страница
         * @example 1
         */
        page: number;
        /**
         * Поиск по названию
         * @example "треков"
         */
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<GetTracksResponse, any>({
        path: `/music/track`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Удалить трек
     *
     * @tags Музыка
     * @name MusicControllerRemoveTrack
     * @request DELETE:/music/track/{id}
     */
    musicControllerRemoveTrack: (id: string, params: RequestParams = {}) =>
      this.request<RemoveTrackResponse, any>({
        path: `/music/track/${id}`,
        method: "DELETE",
        format: "json",
        ...params,
      }),

    /**
     * @description Создать музыку
     *
     * @tags Музыка
     * @name MusicControllerCreateMusic
     * @request POST:/music
     */
    musicControllerCreateMusic: (
      data: CreateMusicDto,
      params: RequestParams = {},
    ) =>
      this.request<CreateMusicResponse, any>({
        path: `/music`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Получить список музыки
     *
     * @tags Музыка
     * @name MusicControllerGetMusics
     * @request GET:/music
     */
    musicControllerGetMusics: (
      query?: {
        /**
         * Поиск по названию
         * @example "музыки"
         */
        search?: string;
        /**
         * Номер страницы
         * @example 1
         */
        page?: number;
        /**
         * Количество элементов на странице
         * @example 10
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<GetMusicsResponse, any>({
        path: `/music`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Получить музыку по идентификатору
     *
     * @tags Музыка
     * @name MusicControllerGetMusicById
     * @request GET:/music/{id}
     */
    musicControllerGetMusicById: (id: string, params: RequestParams = {}) =>
      this.request<GetMusicByIdResponse, any>({
        path: `/music/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description Удалить музыку
     *
     * @tags Музыка
     * @name MusicControllerRemoveMusic
     * @request DELETE:/music/{id}
     */
    musicControllerRemoveMusic: (id: string, params: RequestParams = {}) =>
      this.request<RemoveMusicResponse, any>({
        path: `/music/${id}`,
        method: "DELETE",
        format: "json",
        ...params,
      }),
  };
  perfumes = {
    /**
     * @description Создать парфюм
     *
     * @tags Парфюмы
     * @name PerfumeControllerCreatePerfume
     * @request POST:/perfumes
     */
    perfumeControllerCreatePerfume: (
      data: AdminCreatePerfumeDto,
      params: RequestParams = {},
    ) =>
      this.request<CreatePerfumeResponse, any>({
        path: `/perfumes`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Получить список парфюмов
     *
     * @tags Парфюмы
     * @name PerfumeControllerGetPerfumes
     * @request GET:/perfumes
     */
    perfumeControllerGetPerfumes: (
      query: {
        /**
         * Лимит
         * @example 10
         */
        limit: number;
        /**
         * Страница
         * @example 1
         */
        page: number;
        /**
         * Поиск по названию парфюма или названию коллекции
         * @example "парфюмов"
         */
        search?: string;
        /**
         * Поиск по авторам
         * @example ["25975419-38d1-482e-bc10-2b0dd562362d"]
         */
        authorIds?: string[];
      },
      params: RequestParams = {},
    ) =>
      this.request<GetPerfumesResponse, any>({
        path: `/perfumes`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Получить парфюм по идентификатору
     *
     * @tags Парфюмы
     * @name PerfumeControllerGetPerfumeById
     * @request GET:/perfumes/{id}
     */
    perfumeControllerGetPerfumeById: (id: string, params: RequestParams = {}) =>
      this.request<GetPerfumeByIdResponse, any>({
        path: `/perfumes/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description Редактировать парфюм
     *
     * @tags Парфюмы
     * @name PerfumeControllerEditPerfume
     * @request PUT:/perfumes/{id}
     */
    perfumeControllerEditPerfume: (
      id: string,
      data: EditPerfumeDto,
      params: RequestParams = {},
    ) =>
      this.request<EditPerfumeResponse, any>({
        path: `/perfumes/${id}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Изменить статус парфюма
     *
     * @tags Парфюмы
     * @name PerfumeControllerChangeStatusPerfume
     * @request POST:/perfumes/{id}/status
     */
    perfumeControllerChangeStatusPerfume: (
      id: string,
      data: ChangeStatusPerfumeDto,
      params: RequestParams = {},
    ) =>
      this.request<ChangeStatusPerfumeResponse, any>({
        path: `/perfumes/${id}/status`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
  };
  products = {
    /**
     * @description Создать продукт
     *
     * @tags Продукты
     * @name ProductControllerCreateProduct
     * @request POST:/products
     */
    productControllerCreateProduct: (
      data: CreateProductDto,
      params: RequestParams = {},
    ) =>
      this.request<CreateProductResponse, any>({
        path: `/products`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Получить продукт по идентификатору
     *
     * @tags Продукты
     * @name ProductControllerGetProductById
     * @request GET:/products/{id}
     */
    productControllerGetProductById: (id: string, params: RequestParams = {}) =>
      this.request<GetProductByIdResponse, any>({
        path: `/products/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  providers = {
    /**
     * @description Создать провайдера
     *
     * @tags Магазины
     * @name ProviderControllerCreateProvider
     * @request POST:/providers
     */
    providerControllerCreateProvider: (
      data: CreateProviderDto,
      params: RequestParams = {},
    ) =>
      this.request<CreateProviderResponse, any>({
        path: `/providers`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Получить список провайдеров
     *
     * @tags Магазины
     * @name ProviderControllerGetProviders
     * @request GET:/providers
     */
    providerControllerGetProviders: (
      query: {
        /**
         * Лимит
         * @example 10
         */
        limit: number;
        /**
         * Страница
         * @example 1
         */
        page: number;
        /**
         * Поиск по названию
         * @example "поставщиков"
         */
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<GetProvidersResponse, any>({
        path: `/providers`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Получить провайдера по идентификатору
     *
     * @tags Магазины
     * @name ProviderControllerGetProviderById
     * @request GET:/providers/{id}
     */
    providerControllerGetProviderById: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<GetProviderByIdResponse, any>({
        path: `/providers/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description Удалить провайдера
     *
     * @tags Магазины
     * @name ProviderControllerRemoveProvider
     * @request DELETE:/providers/{id}
     */
    providerControllerRemoveProvider: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<RemoveProviderResponse, any>({
        path: `/providers/${id}`,
        method: "DELETE",
        format: "json",
        ...params,
      }),
  };
  collections = {
    /**
     * @description Создать коллекцию
     *
     * @tags Коллекции
     * @name CollectionControllerCreateCollection
     * @request POST:/collections
     */
    collectionControllerCreateCollection: (
      data: CreateCollectionDto,
      params: RequestParams = {},
    ) =>
      this.request<CreateCollectionResponse, any>({
        path: `/collections`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Получить список коллекций
     *
     * @tags Коллекции
     * @name CollectionControllerGetCollections
     * @request GET:/collections
     */
    collectionControllerGetCollections: (
      query: {
        /**
         * Лимит
         * @example 10
         */
        limit: number;
        /**
         * Страница
         * @example 1
         */
        page: number;
        /**
         * Поиск по названию
         * @example "коллекций"
         */
        search?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<GetCollectionsResponse, any>({
        path: `/collections`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Получить коллекцию по идентификатору
     *
     * @tags Коллекции
     * @name CollectionControllerGetCollectionById
     * @request GET:/collections/{id}
     */
    collectionControllerGetCollectionById: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<GetCollectionByIdResponse, any>({
        path: `/collections/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description Удалить коллекцию
     *
     * @tags Коллекции
     * @name CollectionControllerRemoveCollection
     * @request DELETE:/collections/{id}
     */
    collectionControllerRemoveCollection: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<RemoveCollectionResponse, any>({
        path: `/collections/${id}`,
        method: "DELETE",
        format: "json",
        ...params,
      }),

    /**
     * @description Изменить статус коллекции
     *
     * @tags Коллекции
     * @name CollectionControllerChangeStatusOfCollection
     * @request PUT:/collections/{id}/status
     */
    collectionControllerChangeStatusOfCollection: (
      id: string,
      data: ChangeStatusOfCollectionDto,
      params: RequestParams = {},
    ) =>
      this.request<ChangeStatusOfCollectionResponse, any>({
        path: `/collections/${id}/status`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Добавить продукт в коллекцию
     *
     * @tags Коллекции
     * @name CollectionControllerAddProductForCollection
     * @request POST:/collections/{id}/add-item
     */
    collectionControllerAddProductForCollection: (
      id: string,
      data: AddProductForCollectionDto,
      params: RequestParams = {},
    ) =>
      this.request<AddProductForCollectionResponse, any>({
        path: `/collections/${id}/add-item`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Удалить продукт из коллекции
     *
     * @tags Коллекции
     * @name CollectionControllerRemoveProductFromCollection
     * @request DELETE:/collections/{id}/item/{productId}
     */
    collectionControllerRemoveProductFromCollection: (
      id: string,
      itemId: string,
      productId: string,
      params: RequestParams = {},
    ) =>
      this.request<RemoveProductFromCollectionResponse, any>({
        path: `/collections/${id}/item/${productId}`,
        method: "DELETE",
        format: "json",
        ...params,
      }),
  };
  news = {
    /**
     * @description Получить статьи без контента
     *
     * @tags Статьи
     * @name NewsControllerGetArticles
     * @request GET:/news
     */
    newsControllerGetArticles: (
      query: {
        /**
         * Лимит
         * @example 10
         */
        limit: number;
        /**
         * Страница
         * @example 1
         */
        page: number;
        /** Идентификатор статьи */
        search?: string;
        /** Идентификатор автора статьи */
        authorId?: string;
        /**
         * Статьи старше даты
         * @example "2025-10-24"
         */
        dateFrom?: string;
        /**
         * Статьи младше даты
         * @example "2025-11-01"
         */
        dateTo?: string;
        /** статус статьи */
        status?: "DRAFT" | "PUBLISHED";
        /** Только чьи-то или свои статьи */
        isMy?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<GetArticlesResponse, any>({
        path: `/news`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Создать статью
     *
     * @tags Статьи
     * @name NewsControllerCreateArticle
     * @request POST:/news
     */
    newsControllerCreateArticle: (
      data: AdminCreateArticleDto,
      params: RequestParams = {},
    ) =>
      this.request<CreateArticleResponse, any>({
        path: `/news`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Получить статью
     *
     * @tags Статьи
     * @name NewsControllerGetArticleById
     * @request GET:/news/{id}
     */
    newsControllerGetArticleById: (id: string, params: RequestParams = {}) =>
      this.request<GetArticleByIdResponse, any>({
        path: `/news/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description Удалить статью
     *
     * @tags Статьи
     * @name NewsControllerDeleteArticle
     * @request DELETE:/news/{id}
     */
    newsControllerDeleteArticle: (id: string, params: RequestParams = {}) =>
      this.request<DeleteArticleResponse, any>({
        path: `/news/${id}`,
        method: "DELETE",
        format: "json",
        ...params,
      }),

    /**
     * @description Отредактировать статью
     *
     * @tags Статьи
     * @name NewsControllerEditArticle
     * @request PUT:/news/{id}
     */
    newsControllerEditArticle: (
      id: string,
      data: AdminEditArticleDto,
      params: RequestParams = {},
    ) =>
      this.request<EditArticleResponse, any>({
        path: `/news/${id}`,
        method: "PUT",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Опубликовать статью
     *
     * @tags Статьи
     * @name NewsControllerPublishArticleById
     * @request PUT:/news/{id}/publish
     */
    newsControllerPublishArticleById: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<PublishArticleByIdResponse, any>({
        path: `/news/${id}/publish`,
        method: "PUT",
        format: "json",
        ...params,
      }),
  };
}
