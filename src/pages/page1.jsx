import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchPokemons } from "../api/fetchData";
import { Card, Row, Col, Avatar, Spin } from "antd";

export default function Page1() {
    const { data, isLoading, error } = useQuery({
        queryKey: ["pokemons"],
        queryFn: fetchPokemons,
    });

    if (isLoading) return <Spin tip="Загрузка покемонов..." style={{ margin: 50 }} />;
    if (error) return <div>Ошибка!</div>;

    return (
        <Row gutter={[16, 16]} style={{ padding: 20 }}>
            {data.map((p, idx) => {
                const id = idx + 1;
                return (
                    <Col xs={24} sm={12} md={8} lg={6} key={p.name}>
                        <Card
                            hoverable
                            title={p.name.toUpperCase()}
                            style={{ textAlign: "center", borderRadius: 10 }}
                            bodyStyle={{ padding: 10 }}
                        >
                            <Avatar
                                size={100}
                                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`}
                            />
                        </Card>
                    </Col>
                );
            })}
        </Row>
    );
}
