from sqlalchemy import text

from app.core.database import engine


def check_database():

    with engine.connect() as connection:
        result = connection.execute(text("SELECT PostGIS_Full_Version()"))

        print(result.scalar())


if __name__ == "__main__":
    check_database()
