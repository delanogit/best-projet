/*==============================================================*/
/* Nom de SGBD :  MySQL 5.0                                     */
/* Date de création :  08/03/2026 13:33:01                      */
/*==============================================================*/


drop table if exists CLIENT;

drop table if exists HISTORIQUE;

drop table if exists INTERVENTION;

drop table if exists NOTIFICATION;

drop table if exists PARAMETRE;

drop table if exists TECHNICIEN;

drop table if exists UTILISATEUR;

/*==============================================================*/
/* Table : CLIENT                                               */
/*==============================================================*/
create table CLIENT
(
   IDCLIENT             int not null,
   IDINTERVENTION       int not null,
   NOMCLIENT            varchar(150),
   EMAILCLIENT          varchar(150),
   TELEPHONECLIENT      varchar(20),
   VILLECLIENT          varchar(100),
   primary key (IDCLIENT)
);

/*==============================================================*/
/* Table : HISTORIQUE                                           */
/*==============================================================*/
create table HISTORIQUE
(
   IDHISTORIQUE         int not null,
   IPHISTORIQUE         varchar(45),
   primary key (IDHISTORIQUE)
);

/*==============================================================*/
/* Table : INTERVENTION                                         */
/*==============================================================*/
create table INTERVENTION
(
   IDINTERVENTION       int not null,
   TITREINTERVENTION    varchar(200),
   DESCRIPTIONINTERVENTION text,
   RAPPORTINTERVENTION  text,
   primary key (IDINTERVENTION)
);

/*==============================================================*/
/* Table : NOTIFICATION                                         */
/*==============================================================*/
create table NOTIFICATION
(
   IDNOTIFICATION       int not null,
   MESSAGENOTIFICATION  varchar(300),
   LUNOTIFICATION       bool,
   LIENNOTIFICATION     varchar(255),
   primary key (IDNOTIFICATION)
);

/*==============================================================*/
/* Table : PARAMETRE                                            */
/*==============================================================*/
create table PARAMETRE
(
   IDPARAMETRE          int not null,
   CLEPARAMETRE         varchar(80),
   VALEURPARAMETRE      text,
   primary key (IDPARAMETRE)
);

/*==============================================================*/
/* Table : TECHNICIEN                                           */
/*==============================================================*/
create table TECHNICIEN
(
   IDTECHNICIEN         int not null,
   IDINTERVENTION       int,
   NOMTECHNICIEN        varchar(100),
   PRENOMTECHNICIEN     varchar(100),
   EMAILTECHNICIEN      varchar(150),
   TELEPHONETECHNICIEN  varchar(20),
   ADRESSETECHNICIEN    varchar(255),
   primary key (IDTECHNICIEN)
);

/*==============================================================*/
/* Table : UTILISATEUR                                          */
/*==============================================================*/
create table UTILISATEUR
(
   IDUTILISATEUR        int not null,
   IDINTERVENTION       int not null,
   IDNOTIFICATION       int,
   IDHISTORIQUE         int not null,
   NOMUTILISATEUR       varchar(100),
   PRENOMUTILISATEUR    varchar(100),
   EMAILUTILISATEUR     varchar(150),
   MOTDEPASSEUTILISATEUR varchar(255),
   primary key (IDUTILISATEUR)
);

alter table CLIENT add constraint FK_PASSER foreign key (IDINTERVENTION)
      references INTERVENTION (IDINTERVENTION) on delete restrict on update restrict;

alter table TECHNICIEN add constraint FK_REALISER foreign key (IDINTERVENTION)
      references INTERVENTION (IDINTERVENTION) on delete restrict on update restrict;

alter table UTILISATEUR add constraint FK_CREER foreign key (IDINTERVENTION)
      references INTERVENTION (IDINTERVENTION) on delete restrict on update restrict;

alter table UTILISATEUR add constraint FK_GENERE foreign key (IDHISTORIQUE)
      references HISTORIQUE (IDHISTORIQUE) on delete restrict on update restrict;

alter table UTILISATEUR add constraint FK_RECOIT foreign key (IDNOTIFICATION)
      references NOTIFICATION (IDNOTIFICATION) on delete restrict on update restrict;

