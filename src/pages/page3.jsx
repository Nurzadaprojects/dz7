import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchPlanets } from "../api/fetchData";
import { Card, Col, Row, Spin, Statistic } from "antd";

export default function Page3() {
    const { data, isLoading, error } = useQuery({
        queryKey: ["planets"],
        queryFn: fetchPlanets,
    });

    if (isLoading) return <Spin tip="Загрузка планет..." style={{ margin: 50 }} />;
    if (error) return <div>Ошибка!</div>;

    return (
        <Row gutter={[16, 16]} style={{ padding: 20 }}>
            {data.map((p) => (
                <Col xs={24} sm={12} md={8} key={p.id}>
                    <Card
                        hoverable
                        title={p.englishName}
                        style={{ borderRadius: 10, textAlign: "center" }}
                    >
                        <Statistic title="Масса (kg)" value={p.mass?.massValue || "?"} />
                        <Statistic title="Радиус (км)" value={p.meanRadius || "?"} />
                        <Statistic title="Тип" value={p.bodyType} />
                    </Card>
                </Col>
            ))}
        </Row>
    );
}
