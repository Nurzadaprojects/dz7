import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCountries } from "../api/fetchData";
import { Card, Col, Row, Spin, Typography } from "antd";

const { Title, Text } = Typography;

export default function Page2() {
    const { data, isLoading, error } = useQuery({
        queryKey: ["countries"],
        queryFn: fetchCountries,
    });

    if (isLoading) return <Spin tip="Загрузка стран..." style={{ margin: 50 }} />;
    if (error) return <div>Ошибка!</div>;

    return (
        <Row gutter={[16, 16]} style={{ padding: 20 }}>
            {data.map((c) => (
                <Col xs={24} sm={12} md={8} key={c.cca3}>
                    <Card
                        hoverable
                        cover={<img alt={c.name.common} src={c.flags.png} />}
                        style={{ borderRadius: 10 }}
                    >
                        <Title level={4}>{c.name.common}</Title>
                        <Text>Столица: {c.capital?.[0] || "Нет данных"}</Text>
                        <br />
                        <Text>Регион: {c.region}</Text>
                    </Card>
                </Col>
            ))}
        </Row>
    );
}
