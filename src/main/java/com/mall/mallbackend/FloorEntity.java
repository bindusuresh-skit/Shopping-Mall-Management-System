package com.mall.mallbackend;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class FloorEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Integer id;
    private String floorName;
    private String sectionType;
    private String serviceStatus;

    public FloorEntity() {
    }

    public FloorEntity(Integer id, String floorName, String sectionType, String serviceStatus) {
        this.id = id;
        this.floorName = floorName;
        this.sectionType = sectionType;
        this.serviceStatus = serviceStatus;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getFloorName() {
        return floorName;
    }

    public void setFloorName(String floorName) {
        this.floorName = floorName;
    }

    public String getSectionType() {
        return sectionType;
    }

    public void setSectionType(String sectionType) {
        this.sectionType = sectionType;
    }

    public String getServiceStatus() {
        return serviceStatus;
    }

    public void setServiceStatus(String serviceStatus) {
        this.serviceStatus = serviceStatus;
    }

    @Override
    public String toString() {
        return "FloorEntity [id=" + id + ", floorName=" + floorName +
                ", sectionType=" + sectionType +
                ", serviceStatus=" + serviceStatus + "]";
    }
}